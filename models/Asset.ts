import mongoose from "mongoose"

export interface AssetInterface{
    _id?:mongoose.Types.ObjectId
    type:string,
    name:string,
    value:number,
    holdBalance?:number,
    acquisitionDate?:Date,
    updated_at?:Date,
    notes?:string,
    growthRate?:number,
    created_at?:Date
} 


const assetSchema = new mongoose.Schema({
    type:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true,
    },
    acquisitionDate:{
        type:Date,
        
    },
    value:{
        type:Number,
        required:true,

    },
    holdBalance:{
        type:Number,
        default:0
    },
    growthRate:{
        type:Number,
        
    },
    notes:{
        type:String,

    }
},{timestamps:true});

const Asset = mongoose.models?.Asset || mongoose.model<AssetInterface>("Asset",assetSchema)

export default Asset;