export function calculateFine(
  dueDate: Date | string,
  returnDate: Date | string,
  ratePerDay = 2,
): number {
  const due = new Date(dueDate);
  const returned = new Date(returnDate);

  const diffMs = returned.getTime() - due.getTime();
  if (diffMs <= 0) {
    return 0;
  }

  const msPerDay = 1000 * 60 * 60 * 24;
  const daysLate = Math.ceil(diffMs / msPerDay);

  return Number((daysLate * ratePerDay).toFixed(2));
}