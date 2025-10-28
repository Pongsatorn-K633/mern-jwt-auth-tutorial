import "dotenv/config";
import express from 'express'
import connectToDatabase from './config/db';
import { NODE_ENV, PORT, APP_ORIGIN } from './constants/env';
import cors from 'cors';
import cookieParser from "cookie-parser";
import errorHandler from "./middleware/errorHandler";
import catchErrors from "./utils/catchErrors";
import { OK } from "./constants/http";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    cors({
        origin: APP_ORIGIN,
        credentials: true,
    })
)
app.use(cookieParser());

app.get("/health", (req, res, next) => {
    // throw new Error("Test error handler");
    return res.status(OK).json({
        "status": "healthy!"
    });
})

// app.use("/auth", authRoutes)

app.use(errorHandler);

app.listen(4004, async () => {
    console.log(`Server is running on port ${PORT} in ${NODE_ENV}. [http://localhost:${PORT}]`);
    await connectToDatabase();
});