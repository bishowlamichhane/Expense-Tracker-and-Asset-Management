
import User from "@/models/User"
import { usernameValidation } from "@/app/schemas/signUpSchema"
import { z } from 'zod'
import success from 'zod'
import { connectDB } from "@/lib/db"
import { NextRequest, NextResponse } from "next/server"
const UsernameQuerySchema = z.object({
    username: usernameValidation
})

export async function GET(request: NextRequest) {
    if (request.method !== 'GET') {
        return NextResponse.json({ success: false, error: "Method not allowed" }, { status: 405 })
    }
    await connectDB();

    try {
        const { searchParams } = new URL(request.url)
        const queryParam = {
            username: searchParams.get('username')
        }

        const result = UsernameQuerySchema.safeParse(queryParam)
        console.log(result)

        if (!result.success) {
            const usernameError = result.error.format().username?._errors || []
            return NextResponse.json({
                success: false,
                message: usernameError?.length > 0 ? usernameError.join(', ') : "Invalid query parameters"
            }, { status: 400 })

        }

        const { username } = result.data
        const existingVerifiedUser = await User.findOne({
            username: { $regex: new RegExp(`^${username}$`, 'i') },
            isVerified: true
        })
        if (existingVerifiedUser)
            return NextResponse.json({ success: false, message: "Username already taken" })

        return NextResponse.json({
            succeess: true,
            message: "Username is Available"
        }
            , { status: 200 })


    } catch (error) {
        console.error("Error checking username ", error)
        return NextResponse.json({ success: false, error: error }, { status: 500 })
    }

}

