import { authOptions } from "@/lib/authOptions";
import { connectDB } from "@/lib/db";
import Expense from "@/models/Expense";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest){

    try {
        const session = await getServerSession(authOptions);
        if(!session)
            return NextResponse.json({
        error:"Unauthorized"},{status:401})


        await connectDB();
        const expense = await Expense.find({});

        if(expense.length === 0){
            return NextResponse.json({
                success: true,
                message:"No expense records found", 
                expense: []
            },{status:200});

        }
        else 
        return NextResponse.json({
            success: true,
            message:"Expense records received",
            expense: expense
        },{status:200})

    } catch (error) {
        console.log(error);
        return NextResponse.json({error:"Error receiving expenses"},{status:500})
    }

}