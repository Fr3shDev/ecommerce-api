import mongoose from "mongoose"
import dotenv from 'dotenv'

const connectDB = async (): Promise<void> => {
    try {
        const mongoUri = process.env.MONGODB_URI
        if (!mongoUri) {
            throw new Error('MONGODB_URI environment variable is not defined')
        }
        const conn = await mongoose.connect(mongoUri)
        console.log(`MongoDB Connected: ${conn.connection.host}`)
    } catch (error) {
        console.error('Error connecting to MongoDB:', error)
        process.exit(1)
    }
}

export default connectDB