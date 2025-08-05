import dotenv from 'dotenv';
dotenv.config();

import helmet from "helmet"
import connectDB from './config/database';
import express from 'express';
import cors from 'cors';
import path from "path";
import { setupSwagger } from "./config/swagger";

// Import routes
import categoryRoutes from './routes/categoryRoutes';
import productRoutes from './routes/productRoutes';
import { timeStamp } from "console";
import errorHandler from "./middleware/errorHandler";





// Load environment variables

// Connect to database
connectDB()

const app = express()

// Security middleware
app.use(helmet())
app.use(cors())

// Body parser middleware
app.use(express.json())
app.use(express.urlencoded({extended: true}))

// Serve static files (uploaded images)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

// Setup Swagger documentation
setupSwagger(app);

// Routes
app.use('/api/categories', categoryRoutes)
app.use('/api/products', productRoutes)

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'API is running!',
        timeStamp: new Date().toISOString()
    })
})

// Error handler (must be last middleware)
app.use(errorHandler)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
    console.log(`API Documentation: http://localhost:${PORT}/api-docs`)
})

export default app