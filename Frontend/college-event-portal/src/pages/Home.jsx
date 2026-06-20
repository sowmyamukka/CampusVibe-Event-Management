import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES } from "../data";
import EventCard from "../components/EventCard";
import { getEvents } from "../services/eventService";

export default function Home() {
  const [featuredEvents, setFeaturedEvents] = useState([]);

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const res = await getEvents();

      const events = (res.events || []).slice(0, 3);

      const mappedEvents = events.map((event) => ({
        ...event,
        id: event._id,
        name: event.title,
        seats: event.capacity,
        registered: 0,
        organizer: event.organizer || "College",
        image:
          event.image ||
          "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200",
      }));

      setFeaturedEvents(mappedEvents);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>

        <div className="hero-content">
          <div className="hero-badge">
            <span className="pulse-dot"></span>
            Live Events Available
          </div>

          <h1>
            Discover & Register for
            <br />
            <span className="gradient-text">
              College Events
            </span>
          </h1>

          <p>
            Your gateway to hackathons, cultural
            fests, sports tournaments, workshops,
            seminars and competitions.
          </p>

          <div className="hero-buttons">
            <Link
              to="/dashboard"
              className="btn btn-primary btn-lg"
            >
              Explore Events ✨
            </Link>

            <Link
              to="/student-login"
              className="btn btn-secondary btn-lg"
            >
              Get Started →
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section">
        <div className="section-header">
          <p className="overline">Categories</p>

          <h2>
            Find Events That Match Your Interest
          </h2>

          <p>
            Explore events across different
            categories.
          </p>
        </div>

        <div className="categories-grid">
          {CATEGORIES.filter(
            (c) => c.id !== "all"
          ).map((cat, i) => (
            <Link
              key={cat.id}
              to="/dashboard"
              className="category-card animate-fadeInUp"
              style={{
                animationDelay: `${i * 0.1}s`,
              }}
            >
              <div
                className="category-icon"
                style={{
                  background: `${cat.color}15`,
                }}
              >
                {cat.icon}
              </div>

              <h3>{cat.name}</h3>

              <p>{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Events */}
      <section className="categories-section">
        <div className="section-header">
          <p className="overline">
            Featured
          </p>

          <h2>Upcoming Events</h2>

          <p>
            Don't miss these exciting events.
          </p>
        </div>

        <div className="events-grid">
          {featuredEvents.length > 0 ? (
            featuredEvents.map(
              (event, index) => (
                <EventCard
                  key={event._id}
                  event={event}
                  index={index}
                />
              )
            )
          ) : (
            <div className="empty-state">
              <h3>No Events Available</h3>
            </div>
          )}
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: "40px",
          }}
        >
          <Link
            to="/dashboard"
            className="btn btn-secondary"
          >
            View All Events →
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="categories-section">
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(200px,1fr))",
            gap: "24px",
            textAlign: "center",
          }}
        >
          <div
            className="glass-card"
            style={{ padding: "30px" }}
          >
            <div
              style={{ fontSize: "2rem" }}
            >
              🎪
            </div>

            <h2>{featuredEvents.length}</h2>

            <p>Upcoming Events</p>
          </div>

          <div
            className="glass-card"
            style={{ padding: "30px" }}
          >
            <div
              style={{ fontSize: "2rem" }}
            >
              👥
            </div>

            <h2>5000+</h2>

            <p>Students</p>
          </div>

          <div
            className="glass-card"
            style={{ padding: "30px" }}
          >
            <div
              style={{ fontSize: "2rem" }}
            >
              🏛️
            </div>

            <h2>20+</h2>

            <p>Clubs</p>
          </div>

          <div
            className="glass-card"
            style={{ padding: "30px" }}
          >
            <div
              style={{ fontSize: "2rem" }}
            >
              ✨
            </div>

            <h2>100%</h2>

            <p>Free Registration</p>
          </div>
        </div>
      </section>
    </div>
  );
}