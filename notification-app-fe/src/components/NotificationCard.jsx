import { Card, CardContent, Typography } from "@mui/material";

export function NotificationCard({ notification }) {
  return (
    <Card className="notification-card">
      <CardContent>
        <Typography variant="h6">
          {notification.Title}
        </Typography>

        <Typography>
          {notification.Message}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          {notification.Timestamp}
        </Typography>
      </CardContent>
    </Card>
  );
}