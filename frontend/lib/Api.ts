const API_URL = 
  process.env.NEXT_PUBLIC_API_URL || 
  "https://llt-bullseye-fx.onrender.com";

function getToken() {
  if (typeof window === "undefined") {
    return null;
  }
  return localStorage.getItem('access_token');
}

async function apiFetch(path: string) {
  const token = getToken();
  const headers: HeadersInit = {};
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    headers,
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json();
}

export async function getTrades() {
  return apiFetch('/trades/');
}

export async function getDashboardStats() {
  return apiFetch('/public/stats');
}
