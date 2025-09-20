import { z } from "zod"

export const usernameValidation = z.string()
    .min(2, "Username must be atleast 2 characters")
    .max(20, "Username must be no more than 20 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Username must only contain letters, numbers, and underscores")

export const passwordValidation = z.string()
    .min(8, "Password must be at least 8 characters")
    .max(32, "Password must be no more than 32 characters")
    .refine((val) => /[a-zA-Z]/.test(val), {
        message: "Password must contain at least one letter"
    })
    .refine((val) => /[0-9]/.test(val), {
        message: "Password must contain at least one number"
    })
    .refine((val) => /[!@#$%^&*(),.?":{}|<>]/.test(val), {
        message: "Password must contain at least one special character"
    })

// Helper function to calculate password strength
export const calculatePasswordStrength = (password: string): { strength: string; score: number } => {
    let score = 0;
    let strength = "Weak";

    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (/[a-zA-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;

    if (score <= 2) strength = "Weak";
    else if (score <= 4) strength = "Medium";
    else if (score <= 6) strength = "Strong";
    else strength = "Very Strong";

    return { strength, score };
}

// ... existing code ...
export const SignUpSchema = z.object({
    username: usernameValidation,
    email: z.string().email({ message: "Invalid email address" }),
    password: passwordValidation
})
// ... existing code ...