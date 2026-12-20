const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const todoRoutes = require("./routes/todoRoutes");
const connectDB = require("./config/globaldatabaseconnection");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

app.use("/api/todos", todoRoutes);

const port = Number(process.env.PORT) || 2108;

async function startServer() {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Unable to start the API:", error.message);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  void startServer();
}

module.exports = app;
