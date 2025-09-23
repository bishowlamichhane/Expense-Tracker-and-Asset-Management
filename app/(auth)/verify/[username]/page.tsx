'use client'
import { VerifySchema } from '@/app/schemas/verifySchema';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ApiResponse } from '@/types/ApiResponse';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import axios, { AxiosError } from 'axios';
import { Loader2 } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import * as z from 'zod'

const VerifyEmail = () => {
    const [isVerifying, setIsVerifying] = useState(false);
    const router = useRouter();
    const params = useParams<{ username: string }>();
    console.log(params.username)
    const form = useForm<z.infer<typeof VerifySchema>>({
        resolver: zodResolver(VerifySchema),
        defaultValues: {
            code: ''
        }
    })

    const onSubmit = async (data: z.infer<typeof VerifySchema>) => {
        setIsVerifying(true)
        console.log(data.code)
        try {
            const response = await axios.post('/api/auth/verifyCode', {
                username: params.username,
                verifyCode: data.code
            })

            toast.success(response.data.message, { duration: 2000 })
            router.replace('/login')
            setIsVerifying(false)
        } catch (error) {
            console.error("Error in code verification")
            const axiosError = error as AxiosError<ApiResponse>;
            const errorMessage = axiosError.response?.data.message ?? "Error verifying code"
            toast.error(errorMessage, { duration: 2000 })
            setIsVerifying(false)
        } finally {
            setIsVerifying(false)
        }
    }

    return (
        <div className='flex justify-center items-center min-h-screen bg-gray-100'>
            <div className='w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md'>
                <div className='text-center'>
                    <h1 className='text-4xl font-extrabold tracking-tight lg:text-5xl mb-6'>
                        Verify your account
                    </h1>
                    <p className='mb-4'>Enter the verification code sent to your email</p>
                </div>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
                        <FormField
                            control={form.control}
                            name="code"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Verification Code</FormLabel>
                                    <FormControl>
                                        <Input placeholder="verification code" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <Button type='submit' disabled={isVerifying}>
                            {
                                isVerifying ? (
                                    <>
                                        <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                                        Verifying
                                    </>
                                ) : ('Verify')
                            }
                        </Button>
                    </form>
                </Form>
            </div>
        </div>
    );
};

export default VerifyEmail;
