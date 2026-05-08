import axios from "axios";
import { Log } from "../utils/logger";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzdWdhbnRoLmNzMjNAYml0c2F0aHkuYWMuaW4iLCJleHAiOjE3NzgyMzU2MzEsImlhdCI6MTc3ODIzNDczMSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjYwMTUyZDAzLWU1Y2ItNDYxYy05MjMxLTRhNjgyMDc0NTZmYSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InN1Z2FudGggciIsInN1YiI6ImQxZDEzZTJkLWM2YjItNGQwYy1iZTM4LWM2MGNkZTI2NDY0ZSJ9LCJlbWFpbCI6InN1Z2FudGguY3MyM0BiaXRzYXRoeS5hYy5pbiIsIm5hbWUiOiJzdWdhbnRoIHIiLCJyb2xsTm8iOiI3Mzc2MjMxY3MzMjMiLCJhY2Nlc3NDb2RlIjoidUthSmZtIiwiY2xpZW50SUQiOiJkMWQxM2UyZC1jNmIyLTRkMGMtYmUzOC1jNjBjZGUyNjQ2NGUiLCJjbGllbnRTZWNyZXQiOiJ5WWtUVmZNc0JLVktyY0tNIn0.cYOBgT5xWdtr6HobtLVaO1UXBz5FMl2ID7JYcrp_4Qo";

const API = axios.create({
  baseURL: "http://4.224.186.213/evaluation-service",
  headers: {
    Authorization: `Bearer ${TOKEN}`
  }
});

export const fetchNotifications = async (
  page = 1,
  limit = 10,
  type = ""
) => {
  try {
    await Log(
      "frontend",
      "info",
      "api",
      "Fetching notifications"
    );

    const response = await API.get("/notifications", {
      params: {
        page,
        limit,
        notification_type: type || undefined
      }
    });

    return response.data.notifications || [];
  } catch (error) {
    await Log(
      "frontend",
      "error",
      "api",
      "Failed to fetch notifications"
    );

    return [];
  }
};