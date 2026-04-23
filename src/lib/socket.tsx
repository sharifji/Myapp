import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const connectSocket = (userId: string) => {
socket = io("http://YOUR_SERVER_IP:3000", {
transports: ["websocket"],
query: {
userId,
},
});

socket.on("connect", () => {
    console.log("Socket Connected:", socket?.id);
  });

  socket.on("disconnect", () => {
    console.log("Socket Disconnected");
  });

  return socket;
};

export const getSocket = () => {
  return socket;
};

export const disconnectSocket = () => {
  socket?.disconnect();
};