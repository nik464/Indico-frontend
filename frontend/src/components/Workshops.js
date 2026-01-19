import { useEffect, useState } from "react";
import { fetchEvents } from "../services/indicoApi";
import "./Workshops.css";

/* 🔹 WORKSHOP IMAGES */
import img1 from "../assets/workshops/workshop1.jpg";
import img2 from "../assets/workshops/workshop2.jpg";
import img3 from "../assets/workshops/workshop3.jpg";
import img4 from "../assets/workshops/workshop4.jpg";
import img5 from "../assets/workshops/workshop5.jpg";
import img6 from "../assets/workshops/workshop6.jpg";
import img7 from "../assets/workshops/workshop7.jpg";
import img8 from "../assets/workshops/workshop8.jpg";
import img9 from "../assets/workshops/workshop9.jpg";

/* 🔹 IMAGE POOL */
const workshopImages = [
  img1, img2, img3, img4, img5,
  img6, img7, img8, img9
];

function getWorkshopImage(id) {
  return workshopImages[id % workshopImages.length];
}

/* 🔹 STATUS LOGIC */
function getStatus(event) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const start = new Date(event.startDate.date);
  start.setHours(0, 0, 0, 0);

  const end = new Date(event.endDate.date);
  end.setHours(0, 0, 0, 0);

  if (today < start) return "upcoming";
  if (today > end) return "completed";
  return "live";
}

export default function Workshops() {
  /* 🔹 SOURCE DATA */
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);

  /* 🔹 FILTER STATE */
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  /* 🔹 TAB STATE */
  const [activeTab, setActiveTab] = useState("all");

  /* 🔹 FETCH EVENTS */
  useEffect(() => {
    fetchEvents().then(data => {
      setEvents(data);
      setFilteredEvents(data);
    });
  }, []);

  /* ✅ APPLY FILTER (ONLY ON BUTTON CLICK) */
  function applyFilter() {
    const filtered = events.filter(event => {
      const titleMatch = event.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const locationMatch =
        !location ||
        (event.location &&
          event.location.toLowerCase().includes(location.toLowerCase()));

      return titleMatch && locationMatch;
    });

    setFilteredEvents(filtered);
  }

  /* ✅ AUTO RESET WHEN BOTH FIELDS CLEARED */
  useEffect(() => {
    if (search.trim() === "" && location.trim() === "") {
      setFilteredEvents(events);
    }
  }, [search, location, events]);

  /* 🔹 DERIVED LISTS */
  const upcoming = filteredEvents.filter(e => getStatus(e) === "upcoming");
  const live = filteredEvents.filter(e => getStatus(e) === "live");
  const completed = filteredEvents.filter(e => getStatus(e) === "completed");

  return (
    <div className="workshops-page">

      {/* 🔹 HERO */}
      <div className="hero">
        <div className="hero-content">

          <h1>Workshops</h1>

          {/* 🔹 TABS */}
          <div className="tabs">
            <span
              className={activeTab === "all" ? "active" : ""}
              onClick={() => setActiveTab("all")}
            >
              All Workshops
            </span>

            <span
              className={activeTab === "upcoming" ? "active" : ""}
              onClick={() => setActiveTab("upcoming")}
            >
              Upcoming Workshops
            </span>

            <span
              className={activeTab === "live" ? "active" : ""}
              onClick={() => setActiveTab("live")}
            >
              Live Workshops
            </span>

            <span
              className={activeTab === "completed" ? "active" : ""}
              onClick={() => setActiveTab("completed")}
            >
              Completed
            </span>
          </div>

          {/* 🔹 FILTER BAR */}
          <div className="filters">
            <input
              placeholder="Search by workshop name or topic"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <input
              placeholder="Location"
              value={location}
              onChange={e => setLocation(e.target.value)}
            />

            <button className="apply-btn" onClick={applyFilter}>
              Apply Filter
            </button>
          </div>

        </div>
      </div>

      {/* 🔹 CONTENT */}
      <div className="container">

        {activeTab === "all" && (
          <>
            <Section title="Upcoming Workshops" list={upcoming} type="upcoming" />
            <Section title="Live Workshops" list={live} type="live" />
            <Section title="Completed Workshops" list={completed} type="completed" />
          </>
        )}

        {activeTab === "upcoming" && (
          <Section title="Upcoming Workshops" list={upcoming} type="upcoming" />
        )}

        {activeTab === "live" && (
          <Section title="Live Workshops" list={live} type="live" />
        )}

        {activeTab === "completed" && (
          <Section title="Completed Workshops" list={completed} type="completed" />
        )}

      </div>
    </div>
  );
}

/* 🔹 SECTION */
function Section({ title, list, type }) {
  if (!list.length) return null;

  return (
    <>
      <h2>{title}</h2>
      <div className="grid">
        {list.map(event => (
          <WorkshopCard key={event.id} event={event} type={type} />
        ))}
      </div>
    </>
  );
}
function WorkshopCard({ event, type }) {
  const eventPageUrl = `https://events.echiphub.in/event/${event.id}/`;
  const registrationUrl = `https://events.echiphub.in/event/${event.id}/registrations/`;

  const openLink = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="workshop-card">
      <img
        src={getWorkshopImage(event.id)}
        alt={event.title}
        className="workshop-image"
      />

      <div className="workshop-body">
        <h3>{event.title}</h3>

        {event.location && (
          <p className="location">{event.location}</p>
        )}

        <p className="date">
          {event.startDate.date} – {event.endDate.date}
        </p>

        {/* UPCOMING */}
        {type === "upcoming" && (
          <button
            className="btn upcoming"
            onClick={() => openLink(registrationUrl)}
          >
            Register Now
          </button>
        )}

        {/* LIVE */}
        {type === "live" && (
          <button
            className="btn live"
            onClick={() => openLink(registrationUrl)}
          >
            Join Live
          </button>
        )}

        {/* COMPLETED → EVENT PAGE ONLY */}
        {type === "completed" && (
          <button
            className="btn completed"
            onClick={() => openLink(eventPageUrl)}
          >
            Completed
          </button>
        )}
      </div>
    </div>
  );
}
