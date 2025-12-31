import dotenv from "dotenv";
import connectToDB from "./db/dbConnect.js";
import app from "./app.js";

dotenv.config();

// Connect to database and start the server
const startServer = async () => {
    try {
        await connectToDB();
        console.log("MongoDB connected successfully");

        const PORT = process.env.PORT || 8000;
        app.listen(PORT, () => {
            console.log(`Server is listening on port: ${PORT}`);
        });
    } catch (error) {
        console.log("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
