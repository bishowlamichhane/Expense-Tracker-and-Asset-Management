import { IMessage } from "../models/Message"
export interface ApiResponse {
    success: boolean,
    message: string,
    messages?: Array<IMessage>

}

