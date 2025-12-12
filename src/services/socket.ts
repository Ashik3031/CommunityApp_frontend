// src/services/socket.ts
import { io } from "socket.io-client";
import AsyncStorage from "@react-native-async-storage/async-storage";

let socket = null;

export const getSocket = async () => {
  if (socket && socket.connected) return socket;

  const token = await AsyncStorage.getItem("TOKEN");
  socket = io("http://10.0.2.2:5000", {
    auth: { token },
    transports: ["websocket"],
    autoConnect: true,
  });

  // optional: handle reconnect attempts, log
  socket.on("connect_error", (err) => console.warn("socket connect error", err.message));
  socket.on("reconnect", (attempt) => console.log("socket reconnected", attempt));
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
