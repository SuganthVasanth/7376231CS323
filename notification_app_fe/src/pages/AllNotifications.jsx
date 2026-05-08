import { useEffect, useState } from "react";

import {
  Container,
  Typography
} from "@mui/material";

import NotificationCard from "../components/NotificationCard";

import { fetchNotifications } from "../services/api";

import { Log } from "../utils/logger";

export default function AllNotifications() {
  const [notifications, setNotifications] = useState([]);

  const [viewed, setViewed] = useState(
    JSON.parse(localStorage.getItem("viewed")) || []
  );

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    await Log(
      "frontend",
      "info",
      "page",
      "All notifications page loaded"
    );

    const data = await fetchNotifications();

    setNotifications(data);
  };

  const handleView = (id) => {
    const updated = [...viewed, id];

    setViewed(updated);

    localStorage.setItem(
      "viewed",
      JSON.stringify(updated)
    );
  };

  return (
    <Container sx={{ marginTop: 4 }}>
      <Typography variant="h4" gutterBottom>
        All Notifications
      </Typography>

      {notifications.map((notification) => (
        <NotificationCard
          key={notification.ID}
          notification={notification}
          viewed={viewed.includes(notification.ID)}
          onView={handleView}
        />
      ))}
    </Container>
  );
}