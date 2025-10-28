import mongoose from "mongoose";
import { MONGO_URI } from "../constants/env";

const connectToDatabase = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to the database successfully');
    } catch (error) {
        console.error('Database connection failed:', error);
        process.exit(1);  // shutdown the server/app, if cannot connect to DB
    }
};

export default connectToDatabase;