/**
 * Parses dates safely, guarding against inconsistent string formatting (like missing Z timezone or milliseconds)
 */
export function parseSafeDate(dateStr: string): Date {
  // If the date string does not end with Z or a timezone offset, and is missing milliseconds,
  // append Z to ensure standard UTC parsing, avoiding local timezone shifts.
  let formatted = dateStr;
  if (!dateStr.endsWith('Z') && !dateStr.includes('+') && !dateStr.match(/-\d{2}:\d{2}$/)) {
    // Check if it has milliseconds. If not, we can append .000Z or just Z
    formatted = dateStr.includes('.') ? `${dateStr}Z` : `${dateStr}.000Z`;
  }
  const date = new Date(formatted);
  if (isNaN(date.getTime())) {
    return new Date(dateStr); // Fallback to raw parsing if our manipulation failed
  }
  return date;
}
