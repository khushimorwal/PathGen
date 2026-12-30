// Address of the backend server
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// The token is kept in sessionStorage. The browser clears it when the tab is closed,
// so every new visit starts from the login page. A page refresh keeps the user logged in.
export function getToken() {
  return sessionStorage.getItem('token');
}

export function saveToken(token) {
  sessionStorage.setItem('token', token);
}

// Removes the token and opens the login page
export function logout() {
  sessionStorage.removeItem('token');
  window.location.href = '/login';
}

// Sends a request to the backend and returns the JSON response.
// Every component uses this function, so the token is added in one place.
export async function apiRequest(path, method = 'GET', body = null) {
  const token = getToken();

  const options = {
    method: method,
    headers: { 'Content-Type': 'application/json' }
  };

  if (token) {
    options.headers.Authorization = `Bearer ${token}`;
  }

  if (body) {
    options.body = JSON.stringify(body);
  }

  let res;
  let data;
  try {
    res = await fetch(API_URL + path, options);
    data = await res.json();
  } catch {
    // This runs when the server is off, still starting, or the internet is not working
    throw new Error('Could not reach the server. Please try again in a moment.');
  }

  // 401 means the token is missing, wrong or expired, so the user must log in again
  if (res.status === 401) {
    logout();
  }

  // fetch() does not throw an error for statuses like 400 or 500, so we do it here
  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong');
  }

  return data;
}
