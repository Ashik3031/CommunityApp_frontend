// src/services/userService.ts
import API from "./api";

export const fetchProfile = async () => {
  const res = await API.get("/user/me");
  return res.data; // { user: { ... } }
};
