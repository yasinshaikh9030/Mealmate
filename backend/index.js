import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/dbconnect.js";
import http from "http";
import { Server } from "socket.io";
import router from "./routes/allRoutes.js";
import fileUpload from "express-fileupload";

const app = express();
dotenv.config();
connectDB(); // function call
const PORT = process.env.PORT || 4000;

const server = http.createServer(app); //so need to do app.listen(PORT) instead of server.listen(PORT)
const io = new Server(server, {
  cors: {
    origin: "*", // http://localhost:3000
    methods: ["GET", "POST"],
  },
});
// Socket.io connection
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("A user disconnected", socket.id);
  });
});

// Middleware
app.use(express.json());

app.use(
  fileUpload({
    useTempFiles: true, 
 
  })
);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
app.get("/", (req, res) => {
  res.send("Welcome to the Mealmate");
});

app.use("/api/v1", router);
