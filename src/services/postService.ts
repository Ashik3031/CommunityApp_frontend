// src/services/postService.ts
import API from "./api";

export const fetchPosts = async () => {
  const res = await API.get("/posts");
  return res.data; // array of posts
};

export const createPost = async (payload: { title: string; body: string }) => {
  const res = await API.post("/posts", payload);
  return res.data;
};
