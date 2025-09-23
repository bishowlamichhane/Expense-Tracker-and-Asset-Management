
'use client'

import React, { useEffect, useState } from 'react'
import * as z from 'zod'
import { useForm } from 'react-hook-form'

import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { useDebounceCallback, useDebounceValue } from 'usehooks-ts'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { SignUpSchema } from '../../schemas/signUpSchema'
import axios, { AxiosError } from 'axios'
import { ApiResponse } from '@/types/ApiResponse'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'
import { PasswordStrength } from '@/components/ui/password-strength'
const RegisterPage = () => {
    const [username, setUsername] = useState('')
    const [usernameMessage, setUsernameMessage] = useState('')
    const [isCheckingUsername, setIsCheckingUsername] = useState(false)
    const [password, setPassword] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const debounced = useDebounceCallback(setUsername, 300)

    const router = useRouter()

    //zod implementation

    const form = useForm<z.infer<typeof SignUpSchema>>({
        resolver: zodResolver(SignUpSchema),
        defaultValues: {
            username: '',
            email: '',
            password: ''
        }

    }
    )

    useEffect(() => {
        const checkUsernameUnique = async () => {
            if (username) {
                setIsCheckingUsername(true)
                setUsernameMessage('')
                try {
                    const response = await axios.get(`/api/check-username-unique?username=${username.toLowerCase()}`)
                    const message = response.data.message
                    setUsernameMessage(message)
                } catch (error) {
                    const axiosError = error as AxiosError<ApiResponse>;
                    setUsernameMessage(axiosError.response?.data.message ?? "Error checking username")

                } finally {
                    setIsCheckingUsername(false)
                }
            }
        }
        checkUsernameUnique()
    }, [username])

    const onSubmit = async (data: z.infer<typeof SignUpSchema>) => {
        setIsSubmitting(true)
        try {
            const response = await axios.post<ApiResponse>('/api/auth/register', data)
            toast(
                <div>
                    <strong>Success</strong>
                    <div>{response.data.message}</div>
                </div>,
                { duration: 2000 }
            )
            router.replace(`/verify/${username}`)
            setIsSubmitting(false);
        } catch (error) {
            console.error("Error in signup of user")
            const axiosError = error as AxiosError<ApiResponse>;
            const errorMessage = axiosError.response?.data.message ?? "Error signing up username"
            toast.error(errorMessage, { duration: 2000 })
            setIsSubmitting(false)


        }
    }
    return (
        <div className='flex justify-center items-center min-h-screen bg-gray-100'>
            <div className='w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md'>
               
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
                        <FormField
                            control={form.control}
                            name="username"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Username</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Username" {...field} onChange={(e) => { field.onChange(e); debounced(e.target.value); }} />

                                    </FormControl>
                                    {
                                        isCheckingUsername && <Loader2 className=" animate-spin" />
                                    }
                                    <p className={`text-sm ${usernameMessage === "Username is Available" ? "text-green-500" : "text-red-500"} `}>{usernameMessage}</p>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Email" {...field} />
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
                                        <div className="relative">
                                            <Input 
                                                type='password' 
                                                placeholder="Password" 
                                                {...field} 
                                                onChange={(e) => {
                                                    field.onChange(e)
                                                    setPassword(e.target.value)
                                                }}
                                            />
                                            <PasswordStrength password={password} />
                                        </div>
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
                                ) : ('Signup')
                            }
                        </Button>


                    </form>
                </Form>

                <div className='text-center mt-4'>
                    <p>
                        Already a member?{' '}
                        <Link href="/login" className=' text-blue-600 hover:text-blue-800'>Login</Link >
                    </p>
                </div>

            </div>

        </div >
    )
}

export default RegisterPage