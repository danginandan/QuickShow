import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const allTheaters = [
  {
    id: 1,
    name: "PVR Cinemas",
    location: "Connaught Place, Delhi",
    facilities: ["Recliner", "Parking", "Food Court"],
    shows: ["10:30 AM", "1:45 PM", "5:15 PM", "8:00 PM"],
  },
  {
    id: 2,
    name: "INOX Megaplex",
    location: "Phoenix Mall, Mumbai",
    facilities: ["Dolby Atmos", "Parking"],
    shows: ["11:00 AM", "2:30 PM", "6:00 PM", "9:30 PM"],
  },
  {
    id: 3,
    name: "Cinepolis",
    location: "Baner, Pune",
    facilities: ["4DX", "Food Court", "Parking"],
    shows: ["9:45 AM", "1:00 PM", "4:30 PM", "7:15 PM"],
  },
];

const Theaters = () => {
  const [theaters, setTheaters] = useState([]);
  const [city, setCity] = useState("Delhi");
  const navigate = useNavigate();

  useEffect(() => {
    // Normally, you would filter by city from backend
    setTheaters(allTheaters);
  }, [city]);

  const handleBook = (theaterId, showtime) => {
    navigate(`/seat/${theaterId}?time=${showtime}`);
  };

  return (
    <div className="bg-black min-h-screen text-white px-8 py-6 mt-15">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Theaters in {city}</h2>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="bg-gray-900 text-white border border-gray-700 px-3 py-2 rounded-lg"
        >
          <option value="Delhi">Delhi</option>
          <option value="Mumbai">Mumbai</option>
          <option value="Pune">Pune</option>
        </select>
      </div>

      {/* Theater List */}
      <div className="space-y-6">
        {theaters.map((theater) => (
          <div
            key={theater.id}
            className="bg-gray-900 rounded-xl p-5 shadow-lg hover:shadow-red-500/20 transition"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              {/* Theater Info */}
              <div>
                <h3 className="text-xl font-semibold">{theater.name}</h3>
                <p className="text-sm text-gray-400">{theater.location}</p>
                <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-300">
                  {theater.facilities.map((f, idx) => (
                    <span
                      key={idx}
                      className="border border-gray-600 px-2 py-1 rounded-md"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Showtimes */}
              <div className="flex flex-wrap gap-3 mt-4 md:mt-0">
                {theater.shows.map((time, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleBook(theater.id, time)}
                    className="bg-gray-800 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm transition"
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Theaters;
