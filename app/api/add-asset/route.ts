import { authOptions } from "@/lib/authOptions";

import { connectDB } from "@/lib/db";
import Asset from "@/models/Asset";

import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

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

        const value = form.get("value") as string;
    const name= form.get("name") as string;
    const type = form.get("type") as string;
    const acquisitionDate = form.get("acquisitionDate") as string;
    const notes= form.get("notes") as string;
    const growthRate= form.get("growthRate") as string;
    
      // Validate amount is a valid number
      const amountNum = parseFloat(value);
      if (isNaN(amountNum) || amountNum <= 0) {
        return NextResponse.json(
          { error: "Amount must be a valid positive number" },
          { status: 400 }
        );
      }

      const newAsset = await Asset.create({
        name,
        type,
        growthRate,
        notes,
        value,
        acquisitionDate,
      })

      await newAsset.save();

      return NextResponse.json({message:"New asset Added",asset:newAsset},{status:201})
     


      
  
    } catch (error) {
        console.error("Add asset error:", error);
        return NextResponse.json({
            error:"Failed to upload asset",
            details: error instanceof Error ? error.message : "Unknown error"
        },{
            status:500
        })
    }

}