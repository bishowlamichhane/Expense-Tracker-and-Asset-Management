// "use client";

// import { useState, useEffect } from "react";
// import { useSearchParams } from "next/navigation";
// import { Button } from "@/components/ui/button";
// import {
//     Card,
//     CardContent,
//     CardDescription,
//     CardFooter,
//     CardHeader,
//     CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { DummyDataResponse } from "@/lib/types";
// import { toast } from "sonner";

// interface EsewaConfig {
//     tax_amount: number;
//     total_amount: number;
//     transaction_uuid: string;
//     product_code: string;
//     product_service_charge: number;
//     product_delivery_charge: number;
//     success_url: string;
//     failure_url: string;
//     signed_field_names: string;
//     signature: string;
// }

// interface PaymentResponse {
//     amount: string;
//     esewaConfig: EsewaConfig;
// }

// export default function EsewaPayment() {
//     const searchParams = useSearchParams();
//     const [amount, setAmount] = useState<string>("");
//     const [productName, setProductName] = useState<string>("");
//     const [transactionId, setTransactionId] = useState<string>("");
//     const [isLoading, setIsLoading] = useState<boolean>(false);
//     const [error, setError] = useState<string | null>(null);
//     const [paymentStatus, setPaymentStatus] = useState<string | null>(null);

//     useEffect(() => {
//         // Check for payment status from URL parameters
//         const status = searchParams.get('status');
//         const method = searchParams.get('method');

//         if (status && method) {
//             setPaymentStatus(status);

//             if (status === 'success') {
//                 toast.success(
//                     <div>
//                         <strong>Payment Successful!</strong>
//                         <div>Your {method} payment has been completed successfully.</div>
//                     </div>,
//                     { duration: 5000 }
//                 );
//             } else if (status === 'failed') {
//                 toast.error(
//                     <div>
//                         <strong>Payment Failed</strong>
//                         <div>Your {method} payment was not completed. Please try again.</div>
//                     </div>,
//                     { duration: 5000 }
//                 );
//             }
//         }
//     }, [searchParams]);

//     useEffect(() => {
//         const fetchDummyData = async () => {
//             try {
//                 const response = await fetch("/api/dummy-data?method=esewa");
//                 if (response.ok) {
//                     const data: DummyDataResponse = await response.json();
//                     setAmount(data.amount);
//                     setProductName(data.productName);
//                     setTransactionId(data.transactionId);

//                     toast.success(
//                         <div>
//                             <strong>Data loaded successfully</strong>
//                             <div>Data components have been prefilled</div>
//                         </div>,
//                         { duration: 2000 }
//                     );
//                 }
//             } catch (error) {
//                 console.error("Error fetching dummy data:", error);
//                 toast.error(
//                     <div>
//                         <strong>Data Loading Failed</strong>
//                         <div>Failed to load initial data</div>
//                     </div>,
//                     { duration: 2000 }
//                 );
//             }
//         };

//         fetchDummyData();
//     }, []);

//     const handlePayment = async (e: React.FormEvent<HTMLFormElement>) => {
//         e.preventDefault();
//         setIsLoading(true);
//         setError(null);

//         try {
//             const response = await fetch("/api/initiate-payment", {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({
//                     method: "esewa",
//                     amount,
//                     productName,
//                     transactionId,
//                 }),
//             });

//             if (!response.ok) {
//                 throw new Error(`Payment initiation failed: ${response.statusText}`);
//             }

//             const paymentData: PaymentResponse = await response.json();
//             toast.success(
//                 <div>
//                     <strong>Payment Initiated</strong>
//                     <div>Redirecting to eSewa payment gateway</div>
//                 </div>,
//                 { duration: 2000 }
//             );

//             const form = document.createElement("form");
//             form.method = "POST";
//             form.action = "https://rc-epay.esewa.com.np/api/epay/main/v2/form";

//             const esewaPayload = {
//                 amount: paymentData.amount,
//                 tax_amount: paymentData.esewaConfig.tax_amount,
//                 total_amount: paymentData.esewaConfig.total_amount,
//                 transaction_uuid: paymentData.esewaConfig.transaction_uuid,
//                 product_code: paymentData.esewaConfig.product_code,
//                 product_service_charge: paymentData.esewaConfig.product_service_charge,
//                 product_delivery_charge: paymentData.esewaConfig.product_delivery_charge,
//                 success_url: paymentData.esewaConfig.success_url,
//                 failure_url: paymentData.esewaConfig.failure_url,
//                 signed_field_names: paymentData.esewaConfig.signed_field_names,
//                 signature: paymentData.esewaConfig.signature,
//             };

//             Object.entries(esewaPayload).forEach(([key, value]) => {
//                 const input = document.createElement("input");
//                 input.type = "hidden";
//                 input.name = key;
//                 input.value = String(value);
//                 form.appendChild(input);
//             });

//             document.body.appendChild(form);
//             form.submit();
//             document.body.removeChild(form);
//         } catch (error) {
//             const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
//             console.error("Payment error:", errorMessage);
//             setError("Payment initiation failed. Please try again.");
//             toast.error(
//                 <div>
//                     <strong>Payment Error</strong>
//                     <div>Payment initiation Failed</div>
//                 </div>,
//                 { duration: 2000 }
//             );
//         } finally {
//             setIsLoading(false);
//         }
//     };

//     return (
//         <div className="flex justify-center items-center min-h-screen bg-gray-100">
//             <Card className="w-full max-w-md mx-4">
//                 <CardHeader>
//                     <CardTitle>eSewa Payment</CardTitle>
//                     <CardDescription>Enter payment details for eSewa</CardDescription>
//                 </CardHeader>

//                 {/* Payment Status Display */}
//                 {paymentStatus && (
//                     <CardContent className="pb-0">
//                         {paymentStatus === 'success' ? (
//                             <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
//                                 <div className="flex items-center">
//                                     <div className="w-5 h-5 bg-green-500 rounded-full mr-3"></div>
//                                     <div>
//                                         <h3 className="text-green-800 font-semibold">Payment Successful!</h3>
//                                         <p className="text-green-600 text-sm">Your payment has been completed successfully.</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         ) : (
//                             <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
//                                 <div className="flex items-center">
//                                     <div className="w-5 h-5 bg-red-500 rounded-full mr-3"></div>
//                                     <div>
//                                         <h3 className="text-red-800 font-semibold">Payment Failed</h3>
//                                         <p className="text-red-600 text-sm">Your payment was not completed. Please try again.</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         )}
//                     </CardContent>
//                 )}

//                 <form onSubmit={handlePayment}>
//                     <CardContent className="space-y-4">
//                         {error && (
//                             <div className="text-red-500 text-sm bg-red-50 p-2 rounded">
//                                 {error}
//                             </div>
//                         )}
//                         <div className="space-y-2">
//                             <Label htmlFor="amount">Amount (NPR)</Label>
//                             <Input
//                                 id="amount"
//                                 type="number"
//                                 value={amount}
//                                 onChange={(e) => setAmount(e.target.value)}
//                                 required
//                                 min="1"
//                                 step="0.01"
//                                 placeholder="Enter amount"
//                             />
//                         </div>
//                         <div className="space-y-2">
//                             <Label htmlFor="productName">Product Name</Label>
//                             <Input
//                                 id="productName"
//                                 value={productName}
//                                 onChange={(e) => setProductName(e.target.value)}
//                                 required
//                                 placeholder="Enter product name"
//                                 maxLength={100}
//                             />
//                         </div>
//                         <div className="space-y-2">
//                             <Label htmlFor="transactionId">Transaction ID</Label>
//                             <Input
//                                 id="transactionId"
//                                 value={transactionId}
//                                 onChange={(e) => setTransactionId(e.target.value)}
//                                 required
//                                 placeholder="Enter transaction ID"
//                                 maxLength={50}
//                             />
//                         </div>
//                     </CardContent>
//                     <CardFooter>
//                         <Button
//                             type="submit"
//                             className="w-full"
//                             disabled={isLoading || !amount || !productName || !transactionId}
//                         >
//                             {isLoading ? "Processing..." : "Pay with eSewa"}
//                         </Button>
//                     </CardFooter>
//                 </form>
//             </Card>
//         </div>
//     );
// }

