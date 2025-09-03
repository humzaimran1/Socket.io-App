const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app); // create HTTP server
const io = new Server(server); // attach socket.io to server

// Serve an index.html file
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// When a client connects
io.on("connection", (socket) => {
  console.log("✅ A user connected");

  // Listen for chat message
  socket.on("chat message", (msg) => {
    console.log("💬 Message: " + msg);

    // Broadcast to all clients
    io.emit("chat message", msg);
  });

  // When user disconnects
  socket.on("disconnect", () => {
    console.log("❌ User disconnected");
  });
});

server.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
