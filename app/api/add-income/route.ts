import { authOptions } from "@/lib/authOptions";
import { uploadReceiptsOnCloudinary } from "@/lib/coludinary";
import { connectDB } from "@/lib/db";
import Asset from "@/models/Asset";
import Income from "@/models/Income";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import { IncomeInterface } from "@/models/Income";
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
    const receipt = form.get("receipt") as File | null;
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

      let receiptUrl = "";
      if (receipt) {
        const uploaded = await uploadReceiptsOnCloudinary(receipt) as { secure_url: string };
        receiptUrl = uploaded.secure_url;
      }

      const cashWallet = await Asset.findOne({ name: paymentMethod });
      if (!cashWallet) {
        return NextResponse.json(
          { error: "Payment method asset not found" },
          { status: 400 }
        );
      }

      const newIncome = await Income.create<IncomeInterface>({
        amount: amountNum,
        category,
        type,
        date: new Date(date),
        description,
        paymentMethod:cashWallet._id,
        receipt: receiptUrl,
        userId: session.user._id,
      });
      await Asset.findOneAndUpdate(
        { _id: cashWallet._id },
        { $inc: { value: amountNum } },
        { new: true }
      );
  
      return NextResponse.json(newIncome);
    } catch (error) {
        console.error("Add income error:", error);
        return NextResponse.json({
            error:"Failed to upload income",
            details: error instanceof Error ? error.message : "Unknown error"
        },{
            status:500
        })
    }

}