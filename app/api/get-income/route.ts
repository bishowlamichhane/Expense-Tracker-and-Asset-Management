import { authOptions } from "@/lib/authOptions";
import { connectDB } from "@/lib/db";
import Income from "@/models/Income";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest){

    try {
        const session = await getServerSession(authOptions);
        if(!session)
            return NextResponse.json({
        error:"Unauthorized"},{status:401})


        await connectDB();
        const income = await Income.find().populate("paymentMethod");

        if(income.length === 0){
            return NextResponse.json({
                success: true,
                message:"No income records found", 
                income: []
            },{status:200});

        }
        else 
        return NextResponse.json({
            success: true,
            message:"Income records received",
            income: income
        },{status:200})

    } catch (error) {
        console.log(error);
        return NextResponse.json({error:"Error receiving income"},{status:500})
    }

}