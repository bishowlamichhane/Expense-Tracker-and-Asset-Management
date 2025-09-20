'use client'
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useState } from 'react';

const VerifyEmail = () => {
    const [verifyCode, setVerifyCode] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    const username = searchParams.get("username");

    const submitCode = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/auth/verifyCode', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ verifyCode, username })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to verify");
            }

            router.push('/login');
        } catch (error) {
            console.error("Error verifying: ", error);
            alert("Verification failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100 px-4">
            <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
                    Verify Your Email
                </h2>
                <p className="text-center text-gray-600 mb-6">
                    Enter the 6-digit code we sent to email
                </p>

                <div className="flex flex-col gap-6">
                    <input
                        type="text"
                        maxLength={6}
                        placeholder="Enter code"
                        value={verifyCode}
                        onChange={(e) => setVerifyCode(e.target.value)}
                        className="text-center tracking-widest text-lg font-semibold px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button
                        onClick={submitCode}
                        disabled={loading || verifyCode.length === 0}
                        className={`w-full py-3 rounded-lg text-white font-medium transition ${loading || verifyCode.length === 0
                            ? "bg-blue-300 cursor-not-allowed"
                            : "bg-blue-600 hover:bg-blue-700"
                            }`}
                    >
                        {loading ? (
                            <div className="flex justify-center items-center gap-2">
                                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                Verifying...
                            </div>
                        ) : (
                            "Verify"
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VerifyEmail;
