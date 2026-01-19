import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function AuthCallback() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const code = params.get("code");

    if (code) {
      // ✅ Login successful (Indico authenticated user)
      localStorage.setItem("indico_logged_in", "true");
    }

    navigate("/", { replace: true });
  }, [params, navigate]);

  return <p style={{ padding: 40 }}>Redirecting…</p>;
}
