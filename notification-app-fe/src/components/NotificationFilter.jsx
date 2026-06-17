import { Button, Stack } from "@mui/material";

export function NotificationFilter({ value, onChange }) {
  const filters = ["All", "Placement", "Result", "Event"];

  return (
    <Stack
      direction="row"
      spacing={1}
      className="filter-container"
    >
      {filters.map((filter) => (
        <Button
          key={filter}
          variant={value === filter ? "contained" : "outlined"}
          onClick={() => onChange(filter)}
        >
          {filter}
        </Button>
      ))}
    </Stack>
  );
}