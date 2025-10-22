export const getFileNameFromDisposition = (disposition: string): string => {
  let filename = "export-data.xlsx";

  // First, try filename* (RFC 5987)
  const filenameStarMatch = disposition.match(/filename\*\s*=\s*UTF-8''([^;]+)/i);
  if (filenameStarMatch?.[1]) {
    filename = decodeURIComponent(filenameStarMatch[1]);
    return filename;
  }

  // Fallback: try plain filename=""
  const filenameMatch = disposition.match(/filename\s*=\s*"([^"]+)"/i);
  if (filenameMatch?.[1]) {
    filename = filenameMatch[1];
    return filename;
  }

  return filename;
};