import {create} from "zustand"

export interface Transaction {
    date:Date,
    amount:Number,
    type:string,
    category:string,
    paymentMethod:string,
    description:string,
    receipt:string,
    bill:string

}

