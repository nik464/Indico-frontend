import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

const INDICO_BASE = "https://events.echiphub.in";

/* ===============================
   TOKEN EXCHANGE (FIXED)
=============================== */
app.post("/auth/token", async (req, res) => {
  const { code } = req.body;
  if (!code) return res.status(400).json({ error: "Missing code" });

  try {
    const tokenRes = await axios.post(
      `${INDICO_BASE}/oauth/token`,
      new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: process.env.REDIRECT_URI, // 🔥 SINGLE SOURCE
      }),
      {
        auth: {
          username: process.env.CLIENT_ID,
          password: process.env.CLIENT_SECRET,
        },
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    res.cookie("indico_token", tokenRes.data.access_token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // true in HTTPS
    });

    res.json({ success: true });
  } catch (err) {
    console.error("OAuth token error:", err.response?.data || err.message);
    res.status(500).json({ error: "OAuth failed" });
  }
});


/* ===============================
   AUTH ME (FIXED)
=============================== */
app.get("/auth/me", async (req, res) => {
  const token = req.cookies.indico_token;

  if (!token) {
    return res.json({ authenticated: false });
  }

  try {
    const response = await axios.get(`${INDICO_BASE}/api/user`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    res.json({
      authenticated: true,
      user: response.data,
    });
  } catch (err) {
    console.error("auth/me error:", err.response?.data || err.message);
    res.json({ authenticated: false });
  }
});

/* ===============================
   EVENTS API (WORKING – categ/0)
=============================== */
app.get("/api/events", async (req, res) => {
  try {
    const response = await axios.get(
      `${INDICO_BASE}/export/categ/0.json`,
      {
        headers: {
          Authorization: `Bearer ${process.env.INDICO_API_TOKEN}`,
        },
      }
    );

    // Indico always returns results array
    res.json(response.data.results);
  } catch (err) {
    console.error(
      "Events fetch error:",
      err.response?.data || err.message
    );
    res.status(500).json({ error: "Failed to fetch events" });
  }
});


/* ===============================
   LOGOUT
=============================== */
app.post("/auth/logout", (req, res) => {
  res.clearCookie("indico_token");
  res.json({ success: true });
});

app.listen(5001, () => {
  console.log("🚀 Backend running on http://localhost:5001");
});
