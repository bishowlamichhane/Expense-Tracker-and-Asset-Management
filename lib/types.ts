export type PaymentMethod = "esewa";

// the shape of data coming from frontend -> /api/checkout-session
export interface PaymentRequestData {
    amount: string;       // e.g., "1000"
    productName: string;  // e.g., "Premium Subscription"
    transactionId: string; // unique id from your side
    method: PaymentMethod; // either "esewa" or "khalti"
}
export interface DummyDataResponse {
    amount: string;        // e.g. "1000"
    productName: string;   // e.g. "Premium Subscription"
    transactionId: string; // e.g. "txn-12345"
}