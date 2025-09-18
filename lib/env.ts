export function getSiteUrl() {
  // Use a public env var so it is available on the client when needed
  // Example: https://your-domain.com (no trailing slash recommended)
  const url = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  try {
    return new URL(url).toString().replace(/\/$/, '');
  } catch {
    return 'http://localhost:3000';
  }
}
