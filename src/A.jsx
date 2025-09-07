import React, { useState, useEffect } from 'react';
import axios from 'axios';

// --- Icons ---
const HeartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const MessageCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

// --- Whisper Card ---
const WhisperCard = ({ text, imageUrl, author }) => (
  <div className="bg-white/20 backdrop-blur-md rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out">
    <div className="p-6">
      <p className="text-white text-lg mb-4 font-light leading-relaxed">"{text}"</p>
      {imageUrl && (
        <img
          src={imageUrl}
          alt="Whisper"
          className="w-full h-48 object-cover rounded-xl mb-4"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/600x400/FF69B4/FFFFFF?text=Image+Not+Found';
          }}
        />
      )}
    </div>
    <div className="bg-pink-500/80 px-6 py-3 flex items-center justify-between">
      <span className="text-white font-semibold text-sm">by @{author}</span>
      <div className="flex items-center space-x-4">
        <button className="hover:scale-110 transition-transform"><HeartIcon /></button>
        <button className="hover:scale-110 transition-transform"><MessageCircleIcon /></button>
      </div>
    </div>
  </div>
);

// --- Main Component ---
export default function A() {
  const [whispers, setWhispers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data fallback
  const mockData = [
    { _id: 1, text: "Just as Nahargarh watches over Jaipur from the hills, my heart watches over you with endless love.", imageUrl: 'https://images.unsplash.com/photo-1599834562135-b6fc90e642ca?q=80&w=2000&auto=format&fit=crop', author: 'explorer' },
    { _id: 2, text: "A palace that floats between sky and water, where silence wears the shimmer of the lake.", imageUrl: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2000&auto=format&fit=crop', author: 'dreamer' },
    { _id: 3, text: "Like Amer Fort standing timeless against the Aravallis, my love for you is strong, unshaken, and eternal.", imageUrl: 'https://images.unsplash.com/photo-1603234913362-78a033b93a61?q=80&w=2000&auto=format&fit=crop', author: 'historian' },
    { _id: 4, text: "As the Hawa Mahal breathes with countless windows, my soul has countless windows open only for you.", imageUrl: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7207?q=80&w=2000&auto=format&fit=crop', author: 'poet' },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Replace with your API endpoint
        const response = await axios.get('YOUR_BACKEND_API_ENDPOINT/whispers');
        setWhispers(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
        setWhispers(mockData); // fallback to mock data
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-400 via-pink-300 to-orange-300 font-sans p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Profile Section */}
        <header className="flex flex-col items-center justify-center text-center text-white py-8 relative">
          <button className="absolute top-4 left-4 bg-white/20 p-2 rounded-full hover:bg-white/30 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <img 
            src="https://placehold.co/128x128/FFFFFF/E91E63?text=A" 
            alt="User Avatar" 
            className="w-32 h-32 rounded-full border-4 border-white/50 shadow-lg mb-4"
          />
          <div className="flex items-center space-x-8 mb-4">
            <div className="text-center">
              <p className="text-2xl font-bold">2K</p>
              <p className="text-sm opacity-80">points</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">2K</p>
              <p className="text-sm opacity-80">likes</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{whispers.length}</p>
              <p className="text-sm opacity-80">whispers</p>
            </div>
          </div>
          <div className="flex space-x-4">
            <button className="bg-pink-500 text-white font-bold py-2 px-8 rounded-full shadow-md hover:bg-pink-600 transition-all duration-300">
              Follow
            </button>
            <button className="bg-white/30 backdrop-blur-sm text-white font-bold py-2 px-8 rounded-full shadow-md hover:bg-white/40 transition-all duration-300">
              Chat
            </button>
          </div>
        </header>

        {/* Whispers Title */}
        <div className="text-center my-8">
          <h1 className="text-white text-3xl sm:text-4xl font-bold tracking-wider drop-shadow-md">
            macha_lover12's Whispers
          </h1>
        </div>

        {/* Whispers Grid */}
        <main>
          {loading ? (
            <div className="text-center text-white text-2xl animate-pulse">Loading Whispers...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {whispers.map((whisper) => (
                <WhisperCard 
                  key={whisper._id}
                  text={whisper.text}
                  imageUrl={whisper.imageUrl}
                  author={whisper.author}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
