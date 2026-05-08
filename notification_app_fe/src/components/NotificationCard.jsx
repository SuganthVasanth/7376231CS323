import {
  Card,
  CardContent,
  Typography,
  Chip,
  Button
} from "@mui/material";

export default function NotificationCard({
  notification,
  viewed,
  onView
}) {
  return (
    <Card
      sx={{
        marginBottom: 2,
        opacity: viewed ? 0.6 : 1
      }}
    >
      <CardContent>
        <Typography variant="h6">
          {notification.Type}
        </Typography>

        <Typography>
          {notification.Message}
        </Typography>

        <Typography variant="body2">
          {notification.Timestamp}
        </Typography>

        <Chip
          label={viewed ? "Viewed" : "New"}
          color={viewed ? "default" : "primary"}
          sx={{ marginTop: 1 }}
        />

        <br />

        <Button
          sx={{ marginTop: 2 }}
          variant="contained"
          onClick={() => onView(notification.ID)}
        >
          Mark Viewed
        </Button>
      </CardContent>
    </Card>
  );
}