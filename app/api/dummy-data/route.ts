import { NextResponse } from "next/server";
import { DummyDataResponse } from "@/lib/types";

export async function GET(req: Request) {
    const url = new URL(req.url);
    const method = url.searchParams.get("method");

    if (method === "esewa") {
        const dummyData: DummyDataResponse = {
            amount: "1000",
            productName: "Test Product",
            transactionId: `txn-${Date.now()}`
        };

        return NextResponse.json(dummyData);
    }

    return NextResponse.json(
        { error: "Invalid method" },
        { status: 400 }
    );
}
