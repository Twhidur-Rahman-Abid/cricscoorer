import { createServer } from "node:http";
import next from "next";
import { Server } from "socket.io";

const dev = process.env.NODE_ENV !== "production";
const hostname = "localhost";
const port = 3000;
// when using middleware `hostname` and `port` must be provided below
const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();

let match = [];

const findMatch = (matchId) => match.find((m) => m.matchId === matchId);

const addNewMatch = (matchId, socketId) => {
  if (findMatch(matchId)) return;
  match.push({ matchId, socketId });
};

const removeMatch = (socketId) =>
  (match = match.filter((m) => m.socketId !== socketId));

app.prepare().then(() => {
  const httpServer = createServer(handler);

  const io = new Server(httpServer);

  io.on("connection", (socket) => {
    const socketId = socket.id;
    console.log(`connected: ${socketId}`);

    socket.on("join_match", (matchId) => {
      socket.join(matchId);
      addNewMatch(matchId, socketId);
      console.log(`socket ${socket.id} joined match: ${matchId}`);
      console.log("Current matches:", match);
    });

    socket.on("six", (data) => {
      console.log(`six:`, data);
      const match = findMatch(data.matchId);
      if (!match) return;

      io.to(data.matchId).emit("get-six", data);
    });

    socket.on("disconnect", () => {
      removeMatch(socketId);
      console.log(`disconnected: ${socketId}`);
    });
  });

  httpServer
    .once("error", (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
    });
});
