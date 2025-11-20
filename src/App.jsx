import React, { useState, useEffect } from 'react';

// ==========================================
// 1. DATA GENERATOR (Merged here to fix import errors)
// ==========================================
const airlines = ["Air France", "British Airways", "Delta", "Emirates", "Lufthansa", "United", "Qatar Airways", "Singapore Airlines"];
const cities = ["Paris", "New York", "London", "Dubai", "Tokyo", "Singapore", "Sydney", "Berlin", "Rome", "Barcelona"];
const hotelNames = ["Grand", "Plaza", "Hyatt", "Marriott", "Hilton", "InterContinental", "Ritz", "Four Seasons", "Westin"];
const roomTypes = ["Deluxe King", "Standard Queen", "Executive Suite", "Presidential Suite"];

// Reliable Image Links
const myImages = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80"
];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const generateFlights = (count = 50) => {
  return Array.from({ length: count }, (_, i) => {
    const origin = getRandom(cities);
    let destination = getRandom(cities);
    while (destination === origin) destination = getRandom(cities);

    return {
      id: `FL${100 + i}`,
      airline: getRandom(airlines),
      flight_number: `${getRandom(airlines).substring(0, 2).toUpperCase()}${getRandomInt(100, 999)}`,
      origin: origin,
      destination: destination,
      departure_time: `2024-12-${getRandomInt(10, 30)}T${getRandomInt(10, 23)}:00:00`,
      arrival_time: `2024-12-${getRandomInt(10, 30)}T${getRandomInt(10, 23)}:30:00`,
      duration: `${getRandomInt(2, 14)}h ${getRandomInt(0, 55)}m`,
      price: getRandomInt(200, 1500),
      currency: "USD",
      class: Math.random() > 0.8 ? "Business" : "Economy",
      available_seats: getRandomInt(1, 50)
    };
  });
};

const generateHotels = (count = 50) => {
  return Array.from({ length: count }, (_, i) => {
    const city = getRandom(cities);
    const assignedImage = myImages[i % myImages.length];
    return {
      id: `HT${100 + i}`,
      name: `The ${getRandom(hotelNames)} ${city} Hotel`,
      city: city,
      country: "International",
      address: `${getRandomInt(1, 999)} Main St, ${city}`,
      image: assignedImage, 
      star_rating: getRandomInt(3, 5),
      price_per_night: getRandomInt(100, 800),
      currency: "USD",
      room_type: getRandom(roomTypes),
      amenities: ["WiFi", "Gym", "Spa", "Pool", "Bar", "Parking"].sort(() => 0.5 - Math.random()).slice(0, 4),
      available_rooms: getRandomInt(1, 15),
      check_in: "2024-12-15",
      check_out: "2024-12-20",
      rating: (Math.random() * (5.0 - 3.5) + 3.5).toFixed(1),
      reviews_count: getRandomInt(50, 2000)
    };
  });
};

// ==========================================
// 2. CSS STYLES (Merged here to fix import errors)
// ==========================================
const styles = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
:root { --primary: #0f172a; --accent: #0ea5e9; --secondary: #64748b; --bg: #f8fafc; --surface: #ffffff; --success: #10b981; --warning: #f59e0b; }
html, body, #root, .App { width: 100%; max-width: 100% !important; margin: 0; padding: 0; overflow-x: hidden; }
body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: var(--bg); color: var(--primary); }
.navbar { background: var(--surface); border-bottom: 1px solid #e2e8f0; padding: 1rem 0; position: sticky; top: 0; z-index: 100; width: 100%; }
.nav-content { width: 100%; padding: 0 40px; display: flex; justify-content: space-between; align-items: center; }
.brand-logo { font-size: 1.5rem; font-weight: 800; color: var(--primary); letter-spacing: -0.5px; }
.brand-highlight { color: var(--accent); }
.hero { background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: white; padding: 4rem 0 6rem; text-align: center; width: 100%; }
.hero h1 { font-size: 3rem; margin: 0 0 1rem; font-weight: 800; }
.search-container { width: 90%; max-width: 1200px; margin: -3.5rem auto 2.5rem; background: var(--surface); padding: 1.5rem; border-radius: 16px; box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1); position: relative; z-index: 10; }
.tabs { display: flex; gap: 1rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 1rem; margin-bottom: 1.5rem; }
.tab-btn { background: none; border: none; font-size: 1rem; font-weight: 600; color: var(--secondary); cursor: pointer; padding: 0.75rem 1.25rem; border-radius: 8px; display: flex; align-items: center; gap: 8px; }
.tab-btn.active { background-color: #e0f2fe; color: var(--accent); }
.search-inputs { display: flex; gap: 10px; }
.search-inputs input { flex: 1; padding: 12px 16px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 1rem; }
.search-btn { background: var(--primary); color: white; border: none; padding: 0 32px; border-radius: 8px; font-weight: 700; cursor: pointer; }
.container { width: 100%; padding: 0 40px 60px; }
.card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 24px; width: 100%; }
.card { background: var(--surface); border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; display: flex; flex-direction: column; transition: transform 0.2s; }
.card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px -8px rgba(0,0,0,0.1); }
.flight-top { padding: 1.5rem; border-bottom: 1px dashed #e2e8f0; }
.airline-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.airline-label { font-weight: 700; display: flex; align-items: center; }
.flight-class { font-size: 0.7rem; font-weight: 700; color: var(--secondary); border: 1px solid #e2e8f0; padding: 4px 8px; border-radius: 4px; text-transform: uppercase; }
.route-visual { display: flex; justify-content: space-between; align-items: center; }
.big-time { font-size: 1.5rem; font-weight: 800; display: block; }
.airport-code { font-size: 0.9rem; color: var(--secondary); font-weight: 600; display: block; margin-top: 4px; }
.duration-line { flex: 1; margin: 0 2rem; text-align: center; font-size: 0.8rem; color: var(--secondary); position: relative; }
.duration-line::after { content: ''; display: block; width: 100%; height: 2px; background: #e2e8f0; margin-top: 6px; }
.duration-line::before { content: '✈'; position: absolute; top: 14px; left: 50%; transform: translateX(-50%) rotate(90deg); font-size: 10px; background: white; color: #cbd5e1; padding: 0 5px; }
.flight-bottom { padding: 1.25rem 1.5rem; background: #f8fafc; display: flex; justify-content: space-between; align-items: center; }
.seats-left { font-size: 0.85rem; color: var(--success); font-weight: 600; margin-top: 4px; }
.hotel-image { height: 220px; width: 100%; background-size: cover; background-position: center; position: relative; }
.card-body { padding: 1.5rem; flex: 1; display: flex; flex-direction: column; }
.hotel-header { display: flex; justify-content: space-between; margin-bottom: 0.5rem; }
.hotel-name { font-size: 1.2rem; font-weight: 700; margin: 0; }
.star-rating { background: #fffbeb; color: var(--warning); padding: 4px 8px; border-radius: 6px; font-weight: 700; font-size: 0.85rem; }
.location-text { color: var(--secondary); margin-bottom: 1.25rem; display: flex; align-items: center; gap: 6px; font-size: 0.9rem; }
.amenities-row { display: flex; gap: 8px; margin-bottom: 1.5rem; flex-wrap: wrap; }
.amenity-pill { font-size: 0.75rem; background: #f1f5f9; color: var(--secondary); padding: 4px 12px; border-radius: 20px; font-weight: 600; }
.price-area { margin-top: auto; display: flex; justify-content: space-between; align-items: flex-end; padding-top: 1rem; border-top: 1px solid #f1f5f9; }
.price-value { font-size: 1.5rem; font-weight: 800; color: var(--primary); }
.book-btn { background: var(--primary); color: white; border: none; padding: 10px 20px; border-radius: 10px; font-weight: 600; cursor: pointer; }
`;

// --- SVG ICONS ---
const PlaneIcon = () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>;
const HotelIcon = () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m8-10h2M7 21h14M10 11h2m-2 4h2m-2 4h2"></path></svg>;
const PinIcon = () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>;

function App() {
  const [activeTab, setActiveTab] = useState('flights');
  const [flights, setFlights] = useState([]);
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    setFlights(generateFlights(500));
    setHotels(generateHotels(500));
  }, []);

  return (
    <div className="App">
      <style>{styles}</style>
      <nav className="navbar">
        <div className="nav-content">
          <div className="brand-logo"><span className="brand-highlight">Sky</span>Stay</div>
          <div>Demo Account</div>
        </div>
      </nav>

      <div className="hero">
        <div className="container" style={{paddingBottom: 0}}>
          <h1>Find your next adventure</h1>
          <p>Deals on flights and stays, updated in real-time.</p>
        </div>
      </div>

      <div className="search-container">
        <div className="tabs">
          <button 
            data-tab="flights" 
            className={`tab-btn ${activeTab === 'flights' ? 'active' : ''}`} 
            onClick={() => setActiveTab('flights')}
          >
            <PlaneIcon /> Flights
          </button>
          <button 
            data-tab="hotels" 
            className={`tab-btn ${activeTab === 'hotels' ? 'active' : ''}`} 
            onClick={() => setActiveTab('hotels')}
          >
            <HotelIcon /> Hotels
          </button>
        </div>
        <div className="search-inputs">
          <input type="text" placeholder="Destination" readOnly />
          <input type="text" placeholder="Dates" readOnly />
          <button className="search-btn">Search</button>
        </div>
      </div>

      <main className="container">
        <div className="results-count">Showing {activeTab === 'flights' ? flights.length : hotels.length} results</div>
        <div className="card-grid">
          {activeTab === 'flights' ? flights.map((flight) => (
            <div key={flight.id} className="card flight-card" data-id={flight.id}>
              {/* --- HIDDEN SCRAPER DATA (Fixes 'NoneType' errors) --- */}
              <div style={{ display: 'none' }}>
                   <span className="raw-id">{flight.id}</span>
                   <span className="raw-airline">{flight.airline}</span>
                   <span className="raw-flight-number">{flight.flight_number}</span>
                   <span className="raw-origin">{flight.origin}</span>
                   <span className="raw-destination">{flight.destination}</span>
                   <span className="raw-departure-time">{flight.departure_time}</span>
                   <span className="raw-arrival-time">{flight.arrival_time}</span>
                   <span className="raw-duration">{flight.duration}</span>
                   <span className="raw-price">{flight.price}</span>
                   <span className="raw-currency">{flight.currency}</span>
                   <span className="raw-class">{flight.class}</span>
                   <span className="raw-available-seats">{flight.available_seats}</span>
              </div>
              
              {/* --- VISUAL UI --- */}
              <div className="flight-top">
                <div className="airline-row">
                  <div className="airline-label">
                     <div style={{width:'32px', height:'32px', borderRadius:'50%', background:'#0f172a', color:'white', display:'flex', alignItems:'center', justifyContent:'center', marginRight:'10px', fontSize:'10px', fontWeight:'bold'}}>
                        {flight.airline.substring(0,2).toUpperCase()}
                      </div>
                      {flight.airline}
                  </div>
                  <span className="flight-class">{flight.class}</span>
                </div>
                <div className="route-visual">
                  <div className="time-code"><span className="big-time">{flight.departure_time.split('T')[1].substring(0,5)}</span><span className="airport-code">{flight.origin}</span></div>
                  <div className="duration-line">{flight.duration}</div>
                  <div className="time-code"><span className="big-time">{flight.arrival_time.split('T')[1].substring(0,5)}</span><span className="airport-code">{flight.destination}</span></div>
                </div>
              </div>
              <div className="flight-bottom">
                <div className="seats-left">{flight.available_seats} seats left</div>
                <div className="price-value">${flight.price}</div>
              </div>
            </div>
          )) : hotels.map((hotel) => (
            <div key={hotel.id} className="card hotel-card" data-id={hotel.id}>
               {/* --- HIDDEN SCRAPER DATA (Fixes 'NoneType' errors) --- */}
               <div style={{ display: 'none' }}>
                   <span className="raw-id">{hotel.id}</span>
                   <span className="raw-name">{hotel.name}</span>
                   <span className="raw-city">{hotel.city}</span>
                   <span className="raw-country">{hotel.country}</span>
                   <span className="raw-address">{hotel.address}</span>
                   <span className="raw-star-rating">{hotel.star_rating}</span>
                   <span className="raw-price-per-night">{hotel.price_per_night}</span>
                   <span className="raw-currency">{hotel.currency}</span>
                   <span className="raw-room-type">{hotel.room_type}</span>
                   <span className="raw-available-rooms">{hotel.available_rooms}</span>
                   <span className="raw-amenities">{hotel.amenities.join(',')}</span>
                   <span className="raw-check-in">{hotel.check_in}</span>
                   <span className="raw-check-out">{hotel.check_out}</span>
                   <span className="raw-rating">{hotel.rating}</span>
                   <span className="raw-reviews-count">{hotel.reviews_count}</span>
                </div>

              <div className="hotel-image" style={{backgroundImage: `url(${hotel.image})`}}>
                <div className="image-overlay"></div>
              </div>
              <div className="card-body">
                <div className="hotel-header">
                  <h3 className="hotel-name">{hotel.name}</h3>
                  <span className="star-rating">★ {hotel.star_rating}</span>
                </div>
                <div className="location-text"><PinIcon /> {hotel.city}, {hotel.country}</div>
                <div className="amenities-row">{hotel.amenities.map(am => <span key={am} className="amenity-pill">{am}</span>)}</div>
                <div style={{fontSize: '0.8rem', color: '#64748b', marginBottom: '10px'}}>
                    <strong>Room:</strong> {hotel.room_type}
                    <span style={{marginLeft: '10px', color: hotel.available_rooms < 5 ? '#dc2626' : '#10b981'}}>
                        ({hotel.available_rooms} rooms left)
                    </span>
                </div>
                <div className="price-area">
                   <div><span style={{fontSize:'0.8rem'}}>Per night</span></div>
                   <div className="price-value">${hotel.price_per_night}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;