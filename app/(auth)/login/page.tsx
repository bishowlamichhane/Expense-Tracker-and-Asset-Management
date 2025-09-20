
'use client'

import React, { useDebugValue, useEffect, useState } from 'react'
import * as z from 'zod'
import { useForm } from 'react-hook-form'

import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { SignUpSchema } from '../../schemas/signUpSchema'
import { AxiosError } from 'axios'
import { ApiResponse } from '@/types/ApiResponse'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'
import { SignInSchema } from '@/app/schemas/signInSchema'
import { signIn } from 'next-auth/react'
const page = () => {



    const [isSubmitting, setIsSubmitting] = useState(false)



    const router = useRouter()

    //zod implementation

    const form = useForm<z.infer<typeof SignInSchema>>({
        resolver: zodResolver(SignInSchema),
        defaultValues: {
            identifier: '',
            password: ''
        }

    }
    )

    const onSubmit = async (data: z.infer<typeof SignInSchema>) => {
        setIsSubmitting(true)
        try {
            const result = await signIn('credentials', {
                redirect: false,
                identifier: data.identifier,
                password: data.password
            })
            if (result?.error) {
                if (result?.error == "Credential")
                    toast(
                        <div>
                            <strong>Login Failed</strong>
                            <div>{result?.error}</div>
                        </div>,
                        { duration: 2000 }
                    )
            }
            if (result?.url) {
                router.replace('/')
                toast(
                    <div>
                        <strong>Success</strong>
                        <div>Login Successful</div>
                    </div>,
                    { duration: 2000 }
                )
            }




            setIsSubmitting(false);
        } catch (error) {
            console.error("Error in signup of user")
            const axiosError = error as AxiosError<ApiResponse>;
            let errorMessage = axiosError.response?.data.message ?? "Error signing up username"
            toast.error(errorMessage, { duration: 2000 })
            setIsSubmitting(false)


        }
    }
    return (
        <div className='flex justify-center items-center min-h-screen bg-gray-100'>
            <div className='w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md'>
                <div className='text-center'>
                    <p className='mb-4'>Sign up to keep your finances on track</p>


                </div>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
                        <FormField
                            control={form.control}
                            name="identifier"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email or Username</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Email or Username" {...field} />

                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />



                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <Input type='password' placeholder="Password" {...field} />
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button type='submit' disabled={isSubmitting}>
                            {
                                isSubmitting ? (
                                    <>
                                        <Loader2 className='mr-2 h-4 w-4 animate-spin' />

                                        Please Wait
                                    </>
                                ) : ('Login')
                            }
                        </Button>


                    </form>
                </Form>

                <div className='text-center mt-4'>
                    <p>
                        Don't have an account?{' '}
                        <Link href="/register" className=' text-blue-600 hover:text-blue-800'>Register</Link >
                    </p>
                </div>

            </div>

        </div >
    )
}

export default page