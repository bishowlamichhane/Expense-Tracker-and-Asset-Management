import mongoose, { Schema } from "mongoose"


export interface IMessage {
    content: string,
    sender: mongoose.Types.ObjectId,
    created_at?: Date,
    _id?: mongoose.Types.ObjectId,
    updated_at: Date
}

const messageSchema = new mongoose.Schema<IMessage>({
    content: {
        type: String,
        required: true

    },
    sender: {
        type: Schema.Types.ObjectId,
        ref: "User"
    }
},
    {
        timestamps: true
    })

const Message = mongoose.models?.Message || mongoose.model("Message", messageSchema)

export default Message