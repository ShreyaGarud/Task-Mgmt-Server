const express = require("express");
const cors = require("cors");
require("dotenv").config();
const path = require('path')


const { connectDB } = require("./config/db");

const taskRouter = require("./routes/taskRoute");
const userRouter = require("./routes/userRoute");
const assignTaskRouter = require('./routes/assignTaskRouter')


const app = express();
const port = process.env.PORT || 5004;

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {res.send("Hello World!");});

app.use("/task", taskRouter);
app.use("/user", userRouter);
app.use('/assign-task', assignTaskRouter)

app.use('/uploads', express.static("uploads"))

connectDB();

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});