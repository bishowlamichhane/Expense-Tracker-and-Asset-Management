import mongoose from "mongoose";

export interface ExpenseInterface  
{
    amount:Number,
    type:string,
    category:string,
    date:Date,
    bill:string,
    paymentMethod:string,
    receipt:string
    _id?:mongoose.Types.ObjectId,
    created_at?:mongoose.Types.ObjectId,
    description:string,
    userId:string
}

const expenseSchema = new mongoose.Schema<ExpenseInterface>({
    amount:{
        type:Number,
        required:true,

    },
    type:{
        type:String,
        required:true,

    },
    category:{
        type:String,
        required:true,
    },
    paymentMethod:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
    bill:{
        type:String
    },
    date:{
        type:Date,
        required:true,
    },
    userId:{
        type:String,
        required:true
    }
},{timestamps:true})

const Expense = mongoose.models?.Expense || mongoose.model("Expense",expenseSchema);
export default Expense