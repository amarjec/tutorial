import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';

import connectDB from './config/mongoDB.js';
import userRouter from './routes/userRoute.js';


const PORT = process.env.PORT || 8080;
const app = express();

// 1. Core Middleware MUST come first, right after app initialization.
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use(cors()); 

// 2. database connection here 
await connectDB(); 

app.get('/', (req, res) => {
    res.send("Server is Working!");
});

//route
app.use('/users', userRouter ); // This is now '/users'

app.listen((PORT), () => {
    console.log(`Server is running on port http://localhost:${PORT}`)
})

export default app;