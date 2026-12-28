import dns from "node:dns";
import dotenv from "dotenv";
import connectDB from "./db/dbindex.js";

dotenv.config();

dns.setServers(["8.8.8.8", "1.1.1.1"]);

connectDB();
