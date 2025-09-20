import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { NextRequest, NextResponse } from "next/server";
import { success } from "zod";


export async function POST(req: NextRequest) {
    try {
        await connectDB()
        const { verifyCode, username } = await req.json();
        const decodedUsername = decodeURIComponent(username)
        console.log(decodedUsername)
        console.log(verifyCode)
        const user = await User.findOne({ username: decodedUsername })

        if (!user)
            return NextResponse.json({ success: false, message: "User not found" });

        const isCodeValid = user.verifyCode === verifyCode;
        const isCodeNotExpired = new Date(user.verifyCodeExpiry) > new Date()

        if (isCodeValid && isCodeNotExpired) {
            user.isVerified = true;
            await user.save()
            return NextResponse.json({ success: true, message: "Email Verified Successfully" }, { status: 200 })

        }
        else if (!isCodeValid)
            return NextResponse.json({ success: false, message: "Verification code invalid" }, { status: 400 })
        else {
            return NextResponse.json({ success: false, message: "Verification Code expired, please regiter again" }, { status: 400 })

        }

    } catch (error) {

        return NextResponse.json({ success: false, error: "Error verifying" });
    }


}