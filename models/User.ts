import mongoose, { Schema } from "mongoose";
import bcrypt from 'bcryptjs'

export interface IUser {
    username: string,
    email: string,
    password: string,
    _id?: mongoose.Types.ObjectId,
    created_at?: Date,
    updated_at?: Date,
    verifyCode: string,
    verifyCodeExpiry: Date,
    isVerified: Boolean,

    incomes:mongoose.Types.ObjectId[],
    expenses:mongoose.Types.ObjectId[],
    assets:mongoose.Types.ObjectId[],
    // liabilities:mongoose.Types.ObjectId[],

}

const userSchema = new mongoose.Schema<IUser>({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/.+\@.+\..+/, "please provide valid email address"]
    },
    password: {
        type: String,
        required: true,

    },
    verifyCode: {
        type: String,
        required: true
    },
    verifyCodeExpiry: {
        type: Date,
        required: true
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    incomes: [{


        type: Schema.Types.ObjectId,
        ref: "Income"
    }
    ],
    expenses: [{


        type: Schema.Types.ObjectId,
        ref: "Expense"
    }
    ],
    assets: [{


        type: Schema.Types.ObjectId,
        ref: "Asset"
    }
    ],
    // liabilities: [{


    //     type: Schema.Types.ObjectId,
    //     ref: "Liabilities"
    // }
    // ],


}, { timestamps: true })

userSchema.pre('save', async function (next) {
    if (this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 10)
    }

    return next();

})

const User = mongoose.models?.User || mongoose.model<IUser>("User", userSchema);

export default User