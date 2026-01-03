import axios from "axios";

export const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxZDU5NWQzNTcwNWEzZGEwNWQxYjVkZTBjMDY4ODRjMCIsIm5iZiI6MTc2NzM1ODIzMC45NTgwMDAyLCJzdWIiOiI2OTU3YmYxNjY3Mjc0YzgwMWQ0YWVjYzkiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.ayZleWJ1mNR_-hbPyAInB2JwAl3r5Ozi5Ar9vJvFXCk",
    "Content-Type": "application/json;charset=utf-8",
  },
  params: {
    language: "tr-TR",
  },
});
