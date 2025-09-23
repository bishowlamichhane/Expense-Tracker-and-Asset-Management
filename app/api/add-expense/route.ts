import { authOptions } from "@/lib/authOptions";
import { uploadBillsOnCloudinary } from "@/lib/coludinary";
import { connectDB } from "@/lib/db";
import Expense from "@/models/Expense";
import Asset from "@/models/Asset";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { ExpenseInterface } from "@/models/Expense";
export async function POST(req:NextRequest){

    try {
        const session = await getServerSession(authOptions);

        if(!session){
            return NextResponse.json({
                error:"Unauthorized"
            },{
                status:401
            })
        }
        await connectDB();

        const form = await req.formData();

        const amount = form.get("amount") as string;
    const category = form.get("category") as string;
    const type = form.get("type") as string;
    const date = form.get("date") as string;
    const paymentMethod = form.get("paymentMethod") as string;
    const description= form.get("description") as string;
    const bill = form.get("bill") as File | null;
    if (!amount || !category || !type || !date || !paymentMethod) {
        return NextResponse.json(
          { error: "Missing required fields" },
          { status: 400 }
        );
      }

      // Validate amount is a valid number
      const amountNum = parseFloat(amount);
      if (isNaN(amountNum) || amountNum <= 0) {
        return NextResponse.json(
          { error: "Amount must be a valid positive number" },
          { status: 400 }
        );
      }

      let billURL = "";
      if (bill) {
        const uploaded = await uploadBillsOnCloudinary(bill) as { secure_url: string };
        billURL= uploaded.secure_url;
      }
      // For expenses, paymentMethod is currently a string (asset name). Find the asset.
      const cashWallet = await Asset.findOne({ name: paymentMethod });
      if (!cashWallet) {
        return NextResponse.json(
          { error: "Payment method asset not found" },
          { status: 400 }
        );
      }

      const newExpense = await Expense.create<ExpenseInterface>({
        amount: amountNum,
        category,
        type,
        date: new Date(date),
        description,
        paymentMethod: paymentMethod,
        bill: billURL,
        userId: session.user._id,
      });
      await Asset.findOneAndUpdate(
        { _id: cashWallet._id },
        { $inc: { value: -amountNum } },
        { new: true }
      );
  
      return NextResponse.json(newExpense);
    } catch (error) {
        console.error("Add expense error:", error);
        return NextResponse.json({
            error:"Failed to upload Expense",
            details: error instanceof Error ? error.message : "Unknown error"
        },{
            status:500
        })
    }

}