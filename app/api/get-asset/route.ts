import { authOptions } from "@/lib/authOptions";
import { connectDB } from "@/lib/db";
import Asset from "@/models/Asset";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest){

    try {
        const session = await getServerSession(authOptions);
        if(!session)
            return NextResponse.json({
        error:"Unauthorized"},{status:401})


        await connectDB();
        const asset = await Asset.find();

        if(asset.length === 0){
            return NextResponse.json({
                success: true,
                message:"No asset records found", 
                asset: []
            },{status:200});

        }
        else 
        return NextResponse.json({
            success: true,
            message:"asset records received",
            asset: asset
        },{status:200})

    } catch (error) {
        console.log(error);
        return NextResponse.json({error:"Error receiving asset"},{status:500})
    }

}