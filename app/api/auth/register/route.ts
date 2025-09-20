import { NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";


export async function POST(request: NextRequest) {
    try {
        const { username, email, password } = await request.json()

        if (!email || !password || !username)
            return NextResponse.json({ error: "Email and Password are required" }, { status: 400 })

        await connectDB()
        const existingUserVerifiedByUsername = await User.findOne({ username, isVerified: true })

        if (existingUserVerifiedByUsername)
            return NextResponse.json({ error: "Username already exists" }, { status: 400 })


        const existingUserByEmail = await User.findOne({ email })
        const verifyCode = Math.floor(100000 + Math.random() * 900000).toString()
        if (existingUserByEmail) {
            if (existingUserByEmail.isVerified) {
                return NextResponse.json({
                    success: false, message: "User exists with this email"
                }, { status: 400 })
            }
            else {
                existingUserByEmail.password = password
                existingUserByEmail.verifyCode = verifyCode
                existingUserByEmail.verifyCodeExpiry = new Date(Date.now() + 3600000)
                await existingUserByEmail.save()
            }

        } else {
            const expiryDate = new Date()
            expiryDate.setHours(expiryDate.getHours() + 1)

            const newUser = new User({
                username,
                email,
                password,

                verifyCode,
                verifyCodeExpiry: expiryDate,
                isVerified: false,

        
                messages: []
            })

            await newUser.save()


        }

        //send verification email 
        const emailResponse = await sendVerificationEmail(email, username, verifyCode)

        if (!emailResponse.success)
            return NextResponse.json({ success: false, message: emailResponse.message }, { status: 500 })

        return NextResponse.json({ success: true, message: "User registered. Verification email sent." })




    } catch (err) {
        console.error("Registration Error: ", err)
        return NextResponse.json({ error: "Failed to register user" }, { status: 400 })

    }
}
