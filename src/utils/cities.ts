export type City = { name: string; lat: number; lon: number; tz: number };

// Curated list for birth-place autocomplete (lat/lon in degrees, tz offset in hours).
export const CITIES: City[] = [
  { name: "Surat, Gujarat", lat: 21.1702, lon: 72.8311, tz: 5.5 },
  { name: "Ahmedabad, Gujarat", lat: 23.0225, lon: 72.5714, tz: 5.5 },
  { name: "Vadodara, Gujarat", lat: 22.3072, lon: 73.1812, tz: 5.5 },
  { name: "Rajkot, Gujarat", lat: 22.3039, lon: 70.8022, tz: 5.5 },
  { name: "Bhavnagar, Gujarat", lat: 21.7645, lon: 72.1519, tz: 5.5 },
  { name: "Jamnagar, Gujarat", lat: 22.4707, lon: 70.0577, tz: 5.5 },
  { name: "Gandhinagar, Gujarat", lat: 23.2156, lon: 72.6369, tz: 5.5 },
  { name: "Mumbai, Maharashtra", lat: 19.076, lon: 72.8777, tz: 5.5 },
  { name: "Pune, Maharashtra", lat: 18.5204, lon: 73.8567, tz: 5.5 },
  { name: "Nagpur, Maharashtra", lat: 21.1458, lon: 79.0882, tz: 5.5 },
  { name: "Nashik, Maharashtra", lat: 19.9975, lon: 73.7898, tz: 5.5 },
  { name: "Aurangabad, Maharashtra", lat: 19.8762, lon: 75.3433, tz: 5.5 },
  { name: "Kolhapur, Maharashtra", lat: 16.705, lon: 74.2433, tz: 5.5 },
  { name: "Delhi", lat: 28.6139, lon: 77.209, tz: 5.5 },
  { name: "New Delhi", lat: 28.6139, lon: 77.209, tz: 5.5 },
  { name: "Noida, Uttar Pradesh", lat: 28.5355, lon: 77.391, tz: 5.5 },
  { name: "Gurugram, Haryana", lat: 28.4595, lon: 77.0266, tz: 5.5 },
  { name: "Faridabad, Haryana", lat: 28.4089, lon: 77.3178, tz: 5.5 },
  { name: "Chandigarh", lat: 30.7333, lon: 76.7794, tz: 5.5 },
  { name: "Ludhiana, Punjab", lat: 30.901, lon: 75.8573, tz: 5.5 },
  { name: "Amritsar, Punjab", lat: 31.634, lon: 74.8723, tz: 5.5 },
  { name: "Jalandhar, Punjab", lat: 31.326, lon: 75.5762, tz: 5.5 },
  { name: "Jaipur, Rajasthan", lat: 26.9124, lon: 75.7873, tz: 5.5 },
  { name: "Jodhpur, Rajasthan", lat: 26.2389, lon: 73.0243, tz: 5.5 },
  { name: "Udaipur, Rajasthan", lat: 24.5854, lon: 73.7125, tz: 5.5 },
  { name: "Kota, Rajasthan", lat: 25.2138, lon: 75.8648, tz: 5.5 },
  { name: "Ajmer, Rajasthan", lat: 26.4499, lon: 74.6399, tz: 5.5 },
  { name: "Bikaner, Rajasthan", lat: 28.0229, lon: 73.3119, tz: 5.5 },
  { name: "Lucknow, Uttar Pradesh", lat: 26.8467, lon: 80.9462, tz: 5.5 },
  { name: "Kanpur, Uttar Pradesh", lat: 26.4499, lon: 80.3319, tz: 5.5 },
  { name: "Varanasi, Uttar Pradesh", lat: 25.3176, lon: 82.9739, tz: 5.5 },
  { name: "Prayagraj, Uttar Pradesh", lat: 25.4358, lon: 81.8463, tz: 5.5 },
  { name: "Agra, Uttar Pradesh", lat: 27.1767, lon: 78.0081, tz: 5.5 },
  { name: "Meerut, Uttar Pradesh", lat: 28.9845, lon: 77.7064, tz: 5.5 },
  { name: "Gorakhpur, Uttar Pradesh", lat: 26.7606, lon: 83.3732, tz: 5.5 },
  { name: "Bareilly, Uttar Pradesh", lat: 28.367, lon: 79.4304, tz: 5.5 },
  { name: "Mathura, Uttar Pradesh", lat: 27.4924, lon: 77.6737, tz: 5.5 },
  { name: "Patna, Bihar", lat: 25.5941, lon: 85.1376, tz: 5.5 },
  { name: "Gaya, Bihar", lat: 24.7955, lon: 84.9994, tz: 5.5 },
  { name: "Muzaffarpur, Bihar", lat: 26.1209, lon: 85.3647, tz: 5.5 },
  { name: "Bhagalpur, Bihar", lat: 25.2425, lon: 86.9842, tz: 5.5 },
  { name: "Ranchi, Jharkhand", lat: 23.3441, lon: 85.3096, tz: 5.5 },
  { name: "Jamshedpur, Jharkhand", lat: 22.8046, lon: 86.2029, tz: 5.5 },
  { name: "Dhanbad, Jharkhand", lat: 23.7957, lon: 86.4304, tz: 5.5 },
  { name: "Kolkata, West Bengal", lat: 22.5726, lon: 88.3639, tz: 5.5 },
  { name: "Howrah, West Bengal", lat: 22.5958, lon: 88.2636, tz: 5.5 },
  { name: "Siliguri, West Bengal", lat: 26.7271, lon: 88.3953, tz: 5.5 },
  { name: "Durgapur, West Bengal", lat: 23.5204, lon: 87.3119, tz: 5.5 },
  { name: "Bhubaneswar, Odisha", lat: 20.2961, lon: 85.8245, tz: 5.5 },
  { name: "Cuttack, Odisha", lat: 20.4625, lon: 85.8828, tz: 5.5 },
  { name: "Guwahati, Assam", lat: 26.1445, lon: 91.7362, tz: 5.5 },
  { name: "Bengaluru, Karnataka", lat: 12.9716, lon: 77.5946, tz: 5.5 },
  { name: "Mysuru, Karnataka", lat: 12.2958, lon: 76.6394, tz: 5.5 },
  { name: "Hubballi, Karnataka", lat: 15.3647, lon: 75.124, tz: 5.5 },
  { name: "Mangaluru, Karnataka", lat: 12.9141, lon: 74.856, tz: 5.5 },
  { name: "Belagavi, Karnataka", lat: 15.8497, lon: 74.4977, tz: 5.5 },
  { name: "Hyderabad, Telangana", lat: 17.385, lon: 78.4867, tz: 5.5 },
  { name: "Warangal, Telangana", lat: 17.9689, lon: 79.5941, tz: 5.5 },
  { name: "Visakhapatnam, Andhra Pradesh", lat: 17.6868, lon: 83.2185, tz: 5.5 },
  { name: "Vijayawada, Andhra Pradesh", lat: 16.5062, lon: 80.648, tz: 5.5 },
  { name: "Tirupati, Andhra Pradesh", lat: 13.6288, lon: 79.4192, tz: 5.5 },
  { name: "Guntur, Andhra Pradesh", lat: 16.3067, lon: 80.4365, tz: 5.5 },
  { name: "Chennai, Tamil Nadu", lat: 13.0827, lon: 80.2707, tz: 5.5 },
  { name: "Coimbatore, Tamil Nadu", lat: 11.0168, lon: 76.9558, tz: 5.5 },
  { name: "Madurai, Tamil Nadu", lat: 9.9252, lon: 78.1198, tz: 5.5 },
  { name: "Tiruchirappalli, Tamil Nadu", lat: 10.7905, lon: 78.7047, tz: 5.5 },
  { name: "Salem, Tamil Nadu", lat: 11.6643, lon: 78.146, tz: 5.5 },
  { name: "Kochi, Kerala", lat: 9.9312, lon: 76.2673, tz: 5.5 },
  { name: "Thiruvananthapuram, Kerala", lat: 8.5241, lon: 76.9366, tz: 5.5 },
  { name: "Kozhikode, Kerala", lat: 11.2588, lon: 75.7804, tz: 5.5 },
  { name: "Thrissur, Kerala", lat: 10.5276, lon: 76.2144, tz: 5.5 },
  { name: "Indore, Madhya Pradesh", lat: 22.7196, lon: 75.8577, tz: 5.5 },
  { name: "Bhopal, Madhya Pradesh", lat: 23.2599, lon: 77.4126, tz: 5.5 },
  { name: "Jabalpur, Madhya Pradesh", lat: 23.1815, lon: 79.9864, tz: 5.5 },
  { name: "Gwalior, Madhya Pradesh", lat: 26.2183, lon: 78.1828, tz: 5.5 },
  { name: "Ujjain, Madhya Pradesh", lat: 23.1765, lon: 75.7885, tz: 5.5 },
  { name: "Raipur, Chhattisgarh", lat: 21.2514, lon: 81.6296, tz: 5.5 },
  { name: "Dehradun, Uttarakhand", lat: 30.3165, lon: 78.0322, tz: 5.5 },
  { name: "Haridwar, Uttarakhand", lat: 29.9457, lon: 78.1642, tz: 5.5 },
  { name: "Shimla, Himachal Pradesh", lat: 31.1048, lon: 77.1734, tz: 5.5 },
  { name: "Srinagar, Jammu & Kashmir", lat: 34.0837, lon: 74.7973, tz: 5.5 },
  { name: "Jammu, Jammu & Kashmir", lat: 32.7266, lon: 74.857, tz: 5.5 },
  { name: "Panaji, Goa", lat: 15.4909, lon: 73.8278, tz: 5.5 },
  { name: "Kathmandu, Nepal", lat: 27.7172, lon: 85.324, tz: 5.75 },
  { name: "Colombo, Sri Lanka", lat: 6.9271, lon: 79.8612, tz: 5.5 },
  { name: "Dubai, UAE", lat: 25.2048, lon: 55.2708, tz: 4 },
  { name: "Abu Dhabi, UAE", lat: 24.4539, lon: 54.3773, tz: 4 },
  { name: "Muscat, Oman", lat: 23.5859, lon: 58.4059, tz: 4 },
  { name: "Doha, Qatar", lat: 25.2854, lon: 51.531, tz: 3 },
  { name: "London, UK", lat: 51.5072, lon: -0.1276, tz: 0 },
  { name: "Leicester, UK", lat: 52.6369, lon: -1.1398, tz: 0 },
  { name: "New York, USA", lat: 40.7128, lon: -74.006, tz: -5 },
  { name: "New Jersey, USA", lat: 40.0583, lon: -74.4057, tz: -5 },
  { name: "Chicago, USA", lat: 41.8781, lon: -87.6298, tz: -6 },
  { name: "San Francisco, USA", lat: 37.7749, lon: -122.4194, tz: -8 },
  { name: "Toronto, Canada", lat: 43.6532, lon: -79.3832, tz: -5 },
  { name: "Sydney, Australia", lat: -33.8688, lon: 151.2093, tz: 10 },
  { name: "Melbourne, Australia", lat: -37.8136, lon: 144.9631, tz: 10 },
  { name: "Singapore", lat: 1.3521, lon: 103.8198, tz: 8 },
  { name: "Nairobi, Kenya", lat: -1.2921, lon: 36.8219, tz: 3 },
];

export const DEFAULT_CITY: City = { name: "Surat, Gujarat", lat: 21.1702, lon: 72.8311, tz: 5.5 };

export function searchCities(q: string, limit = 8): City[] {
  const s = q.trim().toLowerCase();
  if (!s) return CITIES.slice(0, limit);
  return CITIES.filter((c) => c.name.toLowerCase().includes(s)).slice(0, limit);
}

export function resolveCity(name: string): City {
  const s = name.trim().toLowerCase();
  if (!s) return DEFAULT_CITY;
  return (
    CITIES.find((c) => c.name.toLowerCase() === s) ||
    CITIES.find((c) => c.name.toLowerCase().startsWith(s.split(",")[0]!.trim())) ||
    CITIES.find((c) => c.name.toLowerCase().includes(s.split(",")[0]!.trim())) ||
    DEFAULT_CITY
  );
}
