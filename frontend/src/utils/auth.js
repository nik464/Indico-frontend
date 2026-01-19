export async function fetchIndicoUser() {
  const token = localStorage.getItem("indico_token");
  if (!token) return null;

  const res = await fetch("http://localhost:5001/auth/user", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) return null;
  return res.json();
}
