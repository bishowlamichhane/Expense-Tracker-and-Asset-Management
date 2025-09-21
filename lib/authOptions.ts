import GithubProvider from "next-auth/providers/github"
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { NextAuthOptions } from "next-auth";
import { connectDB } from "./db";
import User from "@/models/User";
import bcrypt from "bcryptjs";



export const authOptions: NextAuthOptions = {
    providers: [
        GithubProvider({
            clientId: process.env.GITHUB_ID!,
            clientSecret: process.env.GITHUB_SECRET!,
        }),

        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!
        }),

        CredentialsProvider({
            name: "Credentials",
            credentials: {

                identifier: { label: "Email or Username", type: "text" },
                password: { label: "Password", type: "text" },
            },

            async authorize(credentials): Promise<{ id: string; email: string; username: string; isVerified: boolean } | null> {
                if (!credentials?.identifier || !credentials?.password)
                    throw new Error("Missing email or password")


                try {
                    await connectDB();
                    const user = await User.findOne({
                        $or: [
                            { email: credentials.identifier },
                            { username: credentials.identifier }
                        ]
                    });
                    if (!user) {
                        throw new Error("No user found for this data");
                    }
                    if (!user.isVerified)
                        throw new Error("Please verify your account before logging in.")

                    const isValid = await bcrypt.compare(
                        credentials.password, user.password
                    )

                    if (!isValid) {
                        throw new Error("Invalid Password");
                    }
                    return {
                        id: user._id.toString(),
                        email: user.email,
                        username: user.username,
                        isVerified: user.isVerified
                    }




                } catch (err) {
                    console.error("Auth Error: ", err);
                    throw err
                }
            },


        })

    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token._id = user._id?.toString();
                token.isVerified = user.isVerified;
                token.username = user.username;
            }
            return token
        },
        async session({ session, token }) {
            if (token) {
                session.user._id = token._id?.toString();
                session.user.isVerified = token.isVerified;
                session.user.username = token.username;
            }
            return session
        },

    },
    pages: {
        signIn: '/login',
        error: '/login'
    },
    session: {
        strategy: 'jwt',
        maxAge: 30 * 24 * 60 * 60

    },
    secret: process.env.NEXTAUTH_SECRET!
}