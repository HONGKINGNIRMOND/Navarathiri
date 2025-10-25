import React, { useEffect, useState } from "react";
import "./NavarathriPage.css";

// NavarathriPage.jsx
// Single-file React component (Tailwind CSS required in the project)
// Default export a simple, responsive Navarathri festival landing page.

export default function NavarathriPage() {
  // Set the festival start date (adjust if you want a different year/date)
  const festivalStart = new Date("2025-10-15T18:00:00");

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  function getTimeLeft() {
    const now = new Date();
    const diff = festivalStart - now;
    if (diff <= 0) return null;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds };
  }

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const schedule = [
    { day: "Day 1", title: "Kalasha Sthapana & Ganapathi Pooja", time: "6:30 PM" },
    { day: "Day 3", title: "Cultural Evening: Bharatanatyam", time: "7:30 PM" },
    { day: "Day 5", title: "Community Potluck & Music", time: "6:00 PM" },
    { day: "Day 9", title: "Vijayadashami Celebration", time: "5:00 PM" },
  ];

  const gallery = [
    "https://source.unsplash.com/collection/190727/800x600",
    "https://source.unsplash.com/collection/190728/800x600",
    "https://source.unsplash.com/collection/190729/800x600",
    "https://source.unsplash.com/collection/190730/800x600",
  ];

  return (
    <div className="page-container">
      <header className="header">
        <div className="logo-section">
          <div className="logo-icon">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v18m9-9H3" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold">Navarathri Utsav</h1>
            <p className="text-sm text-gray-600">Celebrate nine nights of culture, devotion & joy</p>
          </div>
        </div>
        <nav className="nav">
          <a href="#about" className="hover:text-red-600">About</a>
          <a href="#schedule" className="hover:text-red-600">Schedule</a>
          <a href="#gallery" className="hover:text-red-600">Gallery</a>
          <a href="#recipes" className="hover:text-red-600">Recipes</a>
        </nav>
      </header>

      <main className="main-section">
        {/* Hero */}
        <section className="hero">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">🌺 Navarathri — Nine Nights of Light & Devotion</h2>
            <p className="mt-4 text-gray-600">Join us for traditional rituals, music, dance and tasty festive recipes. Open to all ages — bring family and friends!</p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href="#schedule" className="px-5 py-2 rounded-lg bg-red-600 text-white font-semibold shadow">View Schedule</a>
              <a href="#gallery" className="px-5 py-2 rounded-lg border border-red-200 text-red-700 font-medium">See Photos</a>
            </div>

            <div className="mt-6">
              {timeLeft ? (
                <div className="countdown">
                  <CountdownBox label="Days" value={timeLeft.days} />
                  <CountdownBox label="Hours" value={timeLeft.hours} />
                  <CountdownBox label="Mins" value={timeLeft.minutes} />
                  <CountdownBox label="Secs" value={timeLeft.seconds} />
                </div>
              ) : (
                <div className="mt-3 text-sm text-green-700 font-semibold">The festival is live — join the celebration!</div>
              )}
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="hero-image">
              <img src="https://source.unsplash.com/collection/190727/600x600" alt="Navarathri" className="w-full h-full object-cover" />
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="section about-section">
            <h3 className="text-xl font-bold">What is Navarathri?</h3>
            <p className="mt-3 text-gray-600">Navarathri (also Navratri) is a nine-night Hindu festival celebrating the divine feminine (Devi) in her various forms. It is a time for music, dance, fasting, rituals, and community gatherings.</p>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
              <li className="rounded-md p-3 bg-yellow-50">Traditional Dandiya & Garba nights</li>
              <li className="rounded-md p-3 bg-yellow-50">Daily Pooja & Bhajans</li>
              <li className="rounded-md p-3 bg-yellow-50">Cultural performances</li>
              <li className="rounded-md p-3 bg-yellow-50">Festive recipes & community meals</li>
            </ul>
          </div>

          <aside className="section">
            <h4 className="font-semibold">Quick Tips</h4>
            <ol className="mt-3 text-sm text-gray-700 space-y-2">
              <li>Dress in bright traditional colours on each day.</li>
              <li>Bring a small offering (flowers or fruits) for the deity.</li>
              <li>Arrive early for seating on performance nights.</li>
            </ol>
          </aside>
        </section>

        {/* Schedule */}
        <section id="schedule" className="mt-10">
          <h3 className="text-2xl font-bold">Event Schedule</h3>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {schedule.map((s) => (
              <div key={s.day} className="schedule-card">
                <div className="font-semibold text-sm text-red-600">{s.day}</div>
                <div className="mt-2 text-lg font-medium">{s.title}</div>
                <div className="mt-3 text-sm text-gray-500">Time: {s.time}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="mt-10">
          <h3 className="text-2xl font-bold">Gallery</h3>
          <div className="gallery-grid">
            {gallery.map((url, i) => (
              <div key={i} className="gallery-item">
                <img src={url} alt={`gallery-${i}`} className="w-full h-40 object-cover" />
              </div>
            ))}
          </div>
        </section>

        {/* Recipes / Prasad */}
        <section id="recipes" className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="section">
            <h3 className="text-xl font-bold">Festive Recipes (Prasad)</h3>
            <p className="mt-3 text-gray-600">Simple recipes to make at home as offerings: sweet pongal, kesari, and sabudana khichdi. Here are quick ideas:</p>
            <ul className="mt-4 text-sm text-gray-700 space-y-2">
              <li><strong>Sweet Pongal:</strong> Rice, jaggery, ghee, cashews & cardamom.</li>
              <li><strong>Kesar Kesari:</strong> Sooji (rava), sugar, saffron, ghee, nuts.</li>
              <li><strong>Sabudana Khichdi:</strong> Sago pearls, peanut, potato, green chillies.</li>
            </ul>
          </div>

          <div className="section">
            <h3 className="text-xl font-bold">Devotional Playlist</h3>
            <p className="mt-3 text-gray-600">A short list of devotional songs and bhajans to play during the celebrations.</p>
            <ol className="mt-4 text-sm list-decimal list-inside text-gray-700 space-y-2">
              <li>Ambe Tu Hai Jagdambe Kaali</li>
              <li>Devi Stuti — Traditional Bhajan</li>
              <li>Ganesh Vandana</li>
            </ol>
            <div className="mt-4">
              <a href="#" className="inline-block px-4 py-2 rounded bg-yellow-100 border">Open Playlist</a>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-10 bg-gradient-to-r from-red-50 to-yellow-50 p-6 rounded-lg text-center">
          <h3 className="text-xl font-bold">Want to volunteer or donate?</h3>
          <p className="mt-2 text-gray-700">We welcome volunteers for decorations, food service, and cultural coordination.</p>
          <div className="mt-4">
            <a href="mailto:navarathri@example.com" className="px-5 py-2 rounded bg-red-600 text-white font-semibold">Contact Us</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="max-w-6xl mx-auto text-center text-sm text-gray-600">© {new Date().getFullYear()} Navarathri Utsav • Built with ❤️</div>
      </footer>
    </div>
  );
}

function CountdownBox({ label, value }) {
  return (
    <div className="countdown-box">
      <div className="text-xl font-bold">{value ?? "--"}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
}
