const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const http = require("http");
const passport = require("passport");
const app = express();
const server = http.Server(app);
const io = require("socket.io")(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});
const config = require("./config");
const path = require("path");
require("dotenv").config({ path: __dirname + "/.env" });

const initController = require("./controllers/initController");

app.use(cors("*"));
app.use(bodyParser.json({ limit: "1mb", type: "application/json" }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(function (req, res, next) {
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-Requested-With,content-type"
  );
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept, authorization"
  );
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET,PUT,POST,DELETE,PATCH,OPTIONS"
  );
  next();
});

console.log("=== SERVER STARTING ===");
console.log("Attempting to connect to MongoDB...");
console.log("DB URL:", config.DB.substring(0, 30) + "...");

const models = require("./models/index");

// Add connection timeout warning
setTimeout(() => {
  if (models.mongoose.connection.readyState !== 1) {
    console.log("⚠ MongoDB connection is taking longer than expected...");
    console.log("Connection state:", models.mongoose.connection.readyState);
    console.log(
      "0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting"
    );
  }
}, 5000);

models.mongoose
  .connect(config.DB)
  .then(() => {
    console.log("✓ SERVER CONNECTED TO MONGODB SUCCESSFULLY");
    initController.initTatumBTC();
    initController.initTatumETH();
    initController.initTatumTRX();
    initController.initTatumBSC();
  })
  .catch((err) => {
    console.error("✗ MONGODB CONNECTION ERROR:");
    console.error("Error message:", err.message);
    console.error("Full error:", err);
    process.exit();
  });
app.use(express.static("client"));

app.get("/", (req, res) => {
  res.send("TEST MODE IN HERE");
});

const GoogleAuthTokenStrategy = require("passport-google-auth-token");

passport.use(
  new GoogleAuthTokenStrategy(
    {
      // method: GoogleAuthTokenStrategy.AuthMethods.GoogleTokenAuth,
      method: GoogleAuthTokenStrategy.AuthMethods.GoogleAccessToken,
    },
    function (err, user) {
      if (err) {
        console.error("Authentication error:", err);
        return;
      }
    }
  )
);

async function setupPassportStrategies() {
  passport._strategy("google-auth-token").authenticate({});
}

setupPassportStrategies();

app.use("", require("./middleware/index"), require("./routes/index"));

// Socket.IO connection handling
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("balanceUpdated", (data) => {
    io.emit("balanceUpdated", data);
  });

  socket.on("updateWargerAmount", (data) => {
    io.emit("updateWargerAmount", data);
  });

  socket.on("newBetHistory", (data) => {
    io.emit("newBetHistory", data);
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

server.listen(config.SERVER_PORT, () => {
  console.log(`✓ SERVER STARTED ON PORT ${config.SERVER_PORT}`);
  console.log(`Server is listening at http://localhost:${config.SERVER_PORT}`);
});
