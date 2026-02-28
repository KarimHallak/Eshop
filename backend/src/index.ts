import express from "express";
import { ENV } from "./config/env";
import { clerkMiddleware } from '@clerk/express'
import cors from 'cors'
const app = express();


app.use(cors({origin: ENV.FRONTEND_URL, credentials: true}))

app.use(clerkMiddleware())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.get("/", (req, res) => {
  
  res.json({ message: "Hello World" ,
    endpoints:{
        users:"/api/users",
        products:"/api/products",
        comments:"/api/comments",
        orders:"/api/orders",
        categories:"/api/categories",
        reviews:"/api/reviews",
        carts:"/api/carts",
        payments:"/api/payments",
        shipping:"/api/shipping",
        taxes:"/api/taxes",
        discounts:"/api/discounts",
    } 
  });
});

app.listen(ENV.PORT, () => {
  console.log("Server is running on port:",ENV.PORT);
});