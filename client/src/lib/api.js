const API_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'http://localhost:3000' : '')
).replace(/\/$/, '');

export async function fetchApi(path, options = {}) {
  if (!API_URL) {
    throw new Error('The API is not configured. Set VITE_API_URL to the deployed API URL.');
  }

  const response = await fetch(`${API_URL}${path}`, options);
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      message = Array.isArray(body.message) ? body.message.join(', ') : body.message || message;
    } catch {
      // Keep the status message when the server response is not JSON.
    }
    throw new Error(message);
  }
  return response.json();
}