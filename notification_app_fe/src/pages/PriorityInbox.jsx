import { useEffect, useState } from "react";

import {
  Container,
  Typography
} from "@mui/material";

import NotificationCard from "../components/NotificationCard";

import { fetchNotifications } from "../services/api";

import { calculatePriority } from "../utils/priorityCalculator";

export default function PriorityInbox() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    const data = await fetchNotifications();

    const sorted =
      calculatePriority(data).slice(0, 10);

    setNotifications(sorted);
  };

  return (
    <Container sx={{ marginTop: 4 }}>
      <Typography variant="h4" gutterBottom>
        Priority Inbox
      </Typography>

      {notifications.map((notification) => (
        <NotificationCard
          key={notification.ID}
          notification={notification}
          viewed={false}
          onView={() => {}}
        />
      ))}
    </Container>
  );
}