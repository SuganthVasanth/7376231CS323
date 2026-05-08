const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzdWdhbnRoLmNzMjNAYml0c2F0aHkuYWMuaW4iLCJleHAiOjE3NzgyMzU2MzEsImlhdCI6MTc3ODIzNDczMSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjYwMTUyZDAzLWU1Y2ItNDYxYy05MjMxLTRhNjgyMDc0NTZmYSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6InN1Z2FudGggciIsInN1YiI6ImQxZDEzZTJkLWM2YjItNGQwYy1iZTM4LWM2MGNkZTI2NDY0ZSJ9LCJlbWFpbCI6InN1Z2FudGguY3MyM0BiaXRzYXRoeS5hYy5pbiIsIm5hbWUiOiJzdWdhbnRoIHIiLCJyb2xsTm8iOiI3Mzc2MjMxY3MzMjMiLCJhY2Nlc3NDb2RlIjoidUthSmZtIiwiY2xpZW50SUQiOiJkMWQxM2UyZC1jNmIyLTRkMGMtYmUzOC1jNjBjZGUyNjQ2NGUiLCJjbGllbnRTZWNyZXQiOiJ5WWtUVmZNc0JLVktyY0tNIn0.cYOBgT5xWdtr6HobtLVaO1UXBz5FMl2ID7JYcrp_4Qo";

async function Log(stack, level, pkg, message) {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack: stack,
        level: level,
        package: pkg,
        message: message
      },
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("Log sent:", response.data);
  } catch (error) {
    console.error("Logging failed:", error.message);
  }
}

module.exports = Log;