import "./Header.css";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import nielit from "../assets/workshops/logos/nielit.svg";
import meity from "../assets/workshops/logos/meity.png";
import socteamup from "../assets/workshops/logos/socteamup.png";
import digitalindia from "../assets/workshops/logos/digitalindia.png";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsLoggedIn(localStorage.getItem("indico_logged_in") === "true");
  }, [location.pathname]); // 🔥 runs after redirect

  const loginWithIndico = () => {
    const params = new URLSearchParams({
      client_id: "2303eff2-f1e5-478c-84cc-e5a2f7d9a0fb",
      response_type: "code",
      redirect_uri: "http://localhost:3000/auth/callback",
    });

    window.location.href =
      `https://events.echiphub.in/oauth/authorize?${params.toString()}`;
  };

  const logout = () => {
    localStorage.removeItem("indico_logged_in");

    const w = window.open(
      "https://events.echiphub.in/logout",
      "_blank"
    );

    setTimeout(() => {
      try { w?.close(); } catch {}
      window.location.href = "/";
    }, 100);
  };

  return (
    <div className="top-header">
      <div className="top-header-inner">

        <div className="header-logos">
          <img src={nielit} alt="NIELIT" />
          <img src={meity} alt="MeitY" />
          <img src={socteamup} alt="SOC TeamUp" />
          <img src={digitalindia} alt="Digital India" />
        </div>

        <div className="header-menu">
          <Link to="/">Home</Link>
          <Link to="/workshops">Workshop</Link>
            <span
              className="nav-link"
              onClick={() => {
                const el = document.getElementById("contact-us");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              Contact Us
            </span>



          {isLoggedIn ? (
            <button className="auth-btn logout-btn" onClick={logout}>
              Logout
            </button>
          ) : (
            <>
              <button className="auth-btn login-btn" onClick={loginWithIndico}>
                Login
              </button>
              <a
                className="auth-btn register-btn"
                href="https://events.echiphub.in/register"
                target="_blank"
                rel="noreferrer"
              >
                Register
              </a>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
