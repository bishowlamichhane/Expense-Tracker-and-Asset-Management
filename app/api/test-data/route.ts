import { authOptions } from "@/lib/authOptions";
import { connectDB } from "@/lib/db";
import Income from "@/models/Income";
import Expense from "@/models/Expense";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        await connectDB();

        // Add sample income data
        const sampleIncome = await Income.create({
            amount: 50000,
            category: "Salary",
            type: "Monthly",
            date: new Date(),
            description: "Monthly salary",
            paymentMethod: "Bank Transfer",
            receipt: "",
            userId: session.user._id,
        });

        const sampleIncome2 = await Income.create({
            amount: 15000,
            category: "Freelance",
            type: "Project",
            date: new Date(),
            description: "Freelance project",
            paymentMethod: "UPI",
            receipt: "",
            userId: session.user._id,
        });

        // Add sample expense data
        const sampleExpense = await Expense.create({
            amount: 8000,
            category: "Food",
            type: "Monthly",
            date: new Date(),
            description: "Monthly groceries",
            paymentMethod: "Credit Card",
            receipt: "",
            userId: session.user._id,
        });

        const sampleExpense2 = await Expense.create({
            amount: 15000,
            category: "Rent",
            type: "Monthly",
            date: new Date(),
            description: "Monthly rent",
            paymentMethod: "Bank Transfer",
            receipt: "",
            userId: session.user._id,
        });

        const sampleExpense3 = await Expense.create({
            amount: 3000,
            category: "Transport",
            type: "Monthly",
            date: new Date(),
            description: "Transportation costs",
            paymentMethod: "Cash",
            receipt: "",
            userId: session.user._id,
        });

        return NextResponse.json({
            success: true,
            message: "Test data added successfully",
            data: {
                income: [sampleIncome, sampleIncome2],
                expense: [sampleExpense, sampleExpense2, sampleExpense3]
            }
        });

    } catch (error) {
        console.error("Error adding test data:", error);
        return NextResponse.json({
            error: "Failed to add test data",
            details: error instanceof Error ? error.message : "Unknown error"
        }, { status: 500 });
    }
}

