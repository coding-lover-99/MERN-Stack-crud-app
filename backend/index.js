import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import { configDotenv } from "dotenv";
import route from "./routes/user.Route.js";
import cors from 'cors';
configDotenv();
const PORT = process.env.PORT || 3000
const app = express();
const mongo = process.env.MONGO_URL
app.use(bodyParser.json());
app.use(cors())

if (!mongo) {
    throw new Error("MONGO_URL not defined");
}
mongoose.connect(mongo)
    .then(() => {
        console.log("mongodb is connect is successfully");

        app.listen(PORT, () => {
            console.log(`Server is runnig is on that port: ${PORT}`);

        });
    }).catch((error) => console.log(error));

app.use("/api", route);



