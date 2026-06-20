import { useState, useMemo, useEffect } from "react";
import { CATEGORIES } from "../data";
import EventCard from "../components/EventCard";
import SearchBar from "../components/SearchBar";
import { getEvents } from "../services/eventService";

export default function Dashboard() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const res = await getEvents();

      // Backend returns { success, count, events }
      setEvents(res.events || []);
    } catch (error) {
      console.error(error);
      alert("Failed to load events");
    }
  };

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const title = event.title || "";
      const venue = event.venue || "";
      const category = event.category || "";

      const matchesSearch =
        title.toLowerCase().includes(search.toLowerCase()) ||
        venue.toLowerCase().includes(search.toLowerCase()) ||
        category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "all" || category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [events, search, activeCategory]);

  return (
    <div className="dashboard-page page-transition">
      <div className="dashboard-header">
        <h1>🎪 Upcoming Events</h1>
        <p>Discover and register for exciting campus events</p>
      </div>

      <div className="search-filter-bar">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search events..."
        />

        <div className="filter-chips">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`filter-chip ${
                activeCategory === cat.id ? "active" : ""
              }`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      {filteredEvents.length > 0 ? (
        <div className="events-grid">
          {filteredEvents.map((event, index) => (
            <EventCard
              key={event._id}
              event={{
                ...event,

                // Mapping backend fields to frontend fields
                id: event._id,
                name: event.title,
                maxParticipants: event.capacity,
              }}
              index={index}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>

          <h3>No Events Found</h3>

          <p>Try adjusting your search.</p>

          <button
            className="btn btn-secondary"
            onClick={() => {
              setSearch("");
              setActiveCategory("all");
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}