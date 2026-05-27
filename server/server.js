// import 'dotenv/config';
import { config } from 'dotenv';
import express from 'express';
import cors from 'cors';
import connectDB from './configs/db.js';
import adminRouter from './routes/adminRoutes.js';
import blogRouter from './routes/blogRoutes.js';

config(); // Load environment variables from .env file

const app = express();
await connectDB()

//Middlewares

app.use(cors())
app.use(express.json())
//Routes
app.get('/', (req, res) => res.send("API is Working"))
app.use('/api/admin', adminRouter)
console.log("Blog routes registered at /api/blog");
app.use('/api/blog', blogRouter)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Server is running on port ' + PORT)
})


export default app;