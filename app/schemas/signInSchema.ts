

import { z } from 'zod'

export const SignInSchema = z.object({
    identifier: z.string(),  // identifier means username or email
    password: z.string()
})