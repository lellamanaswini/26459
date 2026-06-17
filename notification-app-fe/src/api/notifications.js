export async function fetchNotifications(
  page = 1,
  limit = 5,
  notificationType = "All"
) {
  const notifications = [
    {
      id: 1,
      Title: "Placement Drive",
      Message: "TCS drive starts tomorrow",
      Timestamp: "17-06-2026",
      Type: "Placement",
    },
    {
      id: 2,
      Title: "Result Published",
      Message: "Semester results released",
      Timestamp: "16-06-2026",
      Type: "Result",
    },
    {
      id: 3,
      Title: "College Fest",
      Message: "Annual fest starts next week",
      Timestamp: "15-06-2026",
      Type: "Event",
    },
  ];

  const filtered =
    notificationType === "All"
      ? notifications
      : notifications.filter(
          (item) => item.Type === notificationType
        );

  return {
    notifications: filtered,
  };
}