export function parseTimeToDate(time: string): Date {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date(); // Current date
  date.setHours(hours, minutes, 0, 0); // Set the time part
  return date;
}
