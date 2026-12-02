/**
 * Automatically determines whether the Christmas & New Year holiday season is active.
 * Active window: Late November (from Nov 20) through early January (up to Jan 7).
 * After Jan 7, this automatically returns false and components revert to their standard look.
 */
export function isHolidaySeasonActive(): boolean {
  const now = new Date();
  const month = now.getMonth(); // 0 = Jan, 10 = Nov, 11 = Dec
  const day = now.getDate();

  // Active during late Nov (from Nov 20), throughout December, and early January (up to Jan 7)
  return (month === 10 && day >= 20) || month === 11 || (month === 0 && day <= 7);
}
