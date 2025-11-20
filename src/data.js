// src/data.js

const airlines = ["Air France", "British Airways", "Delta", "Emirates", "Lufthansa", "United", "Qatar Airways", "Singapore Airlines"];
const cities = ["Paris", "New York", "London", "Dubai", "Tokyo", "Singapore", "Sydney", "Berlin", "Rome", "Barcelona"];
const hotelNames = ["Grand", "Plaza", "Hyatt", "Marriott", "Hilton", "InterContinental", "Ritz", "Four Seasons", "Westin"];
const roomTypes = ["Deluxe King", "Standard Queen", "Executive Suite", "Presidential Suite"];

// --- PASTE YOUR 6 LINKS HERE ---
const myImages = [
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWx8ZW58MHx8MHx8fDA%3D", // Image 1
  "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njh8fGhvdGVsfGVufDB8fDB8fHww", // Image 2
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80", // Image 3
  "https://images.unsplash.com/photo-1490122417551-6ee9691429d0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzl8fGhvdGVsfGVufDB8fDB8fHww", // Image 4
  "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fGhvdGVsfGVufDB8fDB8fHww", // Image 5
  "https://images.unsplash.com/photo-1614957004131-9e8f2a13123c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODd8fGhvdGVsfGVufDB8fDB8fHww"  // Image 6
];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export const generateFlights = (count = 50) => {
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

export const generateHotels = (count = 50) => {
  return Array.from({ length: count }, (_, i) => {
    const city = getRandom(cities);
    
    // LOGIC: Cycle through the 6 images in order
    // i = 0 -> image 0
    // i = 5 -> image 5
    // i = 6 -> image 0 (loops back to start)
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
      available_rooms: getRandomInt(0, 15),
      check_in: "2024-12-15",
      check_out: "2024-12-20",
      rating: (Math.random() * (5.0 - 3.5) + 3.5).toFixed(1),
      reviews_count: getRandomInt(50, 2000)
    };
  });
};