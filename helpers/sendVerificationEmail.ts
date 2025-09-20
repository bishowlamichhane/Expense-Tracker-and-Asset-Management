import { resend } from "../lib/resend"
import VerificationEmail from "@/emails/VerificationEmail";
import { ApiResponse } from "@/types/ApiResponse";


export async function sendVerificationEmail(
    email: string,
    username: string,
    verifyCode: string,

): Promise<ApiResponse> {
    try {
        const { error } = await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: email,
            subject: 'Verification Code',
            react: VerificationEmail({ username, otp: verifyCode }),
        });

        if (error) {
            console.error("Resend API error:", JSON.stringify(error, null, 2));
            return { success: false, message: error.message || "Failed to send verification Email" };
        }

        return { success: true, message: "Verification Email sent successfully" };
    } catch (err) {
        console.error("Error sending verification email:", err);
        return { success: false, message: "Failed to send verification Email" };
    }


}