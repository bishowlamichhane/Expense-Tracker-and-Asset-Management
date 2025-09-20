import mongoose from "mongoose"
const MONGODB_URI = process.env.MONGODB_URI!
if (!MONGODB_URI)
    throw new Error("Please define mongodb_uri in .env")


let cached = global.mongoose;

if (!cached) {
    global.mongoose = { conn: null, promise: null };
    cached = global.mongoose; // <-- Re-assign here
}

export async function connectDB() {
    if (cached.conn) {
        return cached.conn
    }

    if (!cached.promise) {
        const opts = {

            bufferCommands: true,
            maxPoolSize: 10


        }  //depends on the version i am using
        cached.promise = mongoose
            .connect(MONGODB_URI, opts)
            .then(() => mongoose.connection)
    }

    try {
        cached.conn = await cached.promise
    } catch (err) {

        cached.promise = null
        throw err
    }


    return cached.conn

}