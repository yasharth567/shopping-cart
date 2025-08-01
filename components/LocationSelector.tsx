
'use client';

import { useState } from 'react';

interface LocationSelectorProps {
  onLocationSelect: (location: string) => void;
  selectedLocation?: string;
}

export default function LocationSelector({ onLocationSelect, selectedLocation }: LocationSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Comprehensive global cities list
  const globalCities = [
    // North America
    'New York, NY, USA', 'Los Angeles, CA, USA', 'Chicago, IL, USA', 'Houston, TX, USA', 'Phoenix, AZ, USA',
    'Philadelphia, PA, USA', 'San Antonio, TX, USA', 'San Diego, CA, USA', 'Dallas, TX, USA', 'San Jose, CA, USA',
    'Austin, TX, USA', 'Jacksonville, FL, USA', 'San Francisco, CA, USA', 'Columbus, OH, USA', 'Charlotte, NC, USA',
    'Fort Worth, TX, USA', 'Indianapolis, IN, USA', 'Seattle, WA, USA', 'Denver, CO, USA', 'Washington, DC, USA',
    'Boston, MA, USA', 'El Paso, TX, USA', 'Nashville, TN, USA', 'Detroit, MI, USA', 'Oklahoma City, OK, USA',
    'Portland, OR, USA', 'Las Vegas, NV, USA', 'Memphis, TN, USA', 'Louisville, KY, USA', 'Baltimore, MD, USA',
    'Milwaukee, WI, USA', 'Albuquerque, NM, USA', 'Tucson, AZ, USA', 'Fresno, CA, USA', 'Sacramento, CA, USA',
    'Miami, FL, USA', 'Atlanta, GA, USA', 'Raleigh, NC, USA', 'Omaha, NE, USA', 'Colorado Springs, CO, USA',
    
    // Canada
    'Toronto, ON, Canada', 'Montreal, QC, Canada', 'Vancouver, BC, Canada', 'Calgary, AB, Canada', 'Edmonton, AB, Canada',
    'Ottawa, ON, Canada', 'Winnipeg, MB, Canada', 'Quebec City, QC, Canada', 'Hamilton, ON, Canada', 'Kitchener, ON, Canada',

    // Europe
    'London, UK', 'Paris, France', 'Berlin, Germany', 'Madrid, Spain', 'Rome, Italy', 'Amsterdam, Netherlands',
    'Vienna, Austria', 'Brussels, Belgium', 'Stockholm, Sweden', 'Copenhagen, Denmark', 'Oslo, Norway',
    'Helsinki, Finland', 'Zurich, Switzerland', 'Dublin, Ireland', 'Prague, Czech Republic', 'Budapest, Hungary',
    'Warsaw, Poland', 'Barcelona, Spain', 'Milan, Italy', 'Munich, Germany', 'Hamburg, Germany', 'Lyon, France',
    'Marseille, France', 'Naples, Italy', 'Turin, Italy', 'Rotterdam, Netherlands', 'The Hague, Netherlands',
    'Frankfurt, Germany', 'Cologne, Germany', 'Stuttgart, Germany', 'Dortmund, Germany', 'Düsseldorf, Germany',
    'Essen, Germany', 'Bremen, Germany', 'Dresden, Germany', 'Leipzig, Germany', 'Hannover, Germany',

    // Asia
    'Tokyo, Japan', 'Shanghai, China', 'Beijing, China', 'Guangzhou, China', 'Shenzhen, China', 'Mumbai, India',
    'Delhi, India', 'Bangalore, India', 'Hyderabad, India', 'Chennai, India', 'Kolkata, India', 'Pune, India',
    'Ahmedabad, India', 'Jaipur, India', 'Surat, India', 'Lucknow, India', 'Kanpur, India', 'Nagpur, India',
    'Indore, India', 'Thane, India', 'Bhopal, India', 'Visakhapatnam, India', 'Pimpri-Chinchwad, India',
    'Seoul, South Korea', 'Busan, South Korea', 'Incheon, South Korea', 'Daegu, South Korea', 'Daejeon, South Korea',
    'Gwangju, South Korea', 'Suwon, South Korea', 'Ulsan, South Korea', 'Changwon, South Korea', 'Goyang, South Korea',
    'Osaka, Japan', 'Yokohama, Japan', 'Nagoya, Japan', 'Sapporo, Japan', 'Fukuoka, Japan', 'Kobe, Japan',
    'Kawasaki, Japan', 'Kyoto, Japan', 'Saitama, Japan', 'Hiroshima, Japan', 'Sendai, Japan', 'Kitakyushu, Japan',

    // Southeast Asia
    'Singapore', 'Bangkok, Thailand', 'Jakarta, Indonesia', 'Manila, Philippines', 'Kuala Lumpur, Malaysia',
    'Ho Chi Minh City, Vietnam', 'Hanoi, Vietnam', 'Yangon, Myanmar', 'Phnom Penh, Cambodia', 'Vientiane, Laos',
    'Brunei', 'Surabaya, Indonesia', 'Medan, Indonesia', 'Bandung, Indonesia', 'Bekasi, Indonesia',
    'Tangerang, Indonesia', 'Depok, Indonesia', 'Semarang, Indonesia', 'Palembang, Indonesia', 'Makassar, Indonesia',

    // Middle East
    'Dubai, UAE', 'Abu Dhabi, UAE', 'Sharjah, UAE', 'Riyadh, Saudi Arabia', 'Jeddah, Saudi Arabia',
    'Mecca, Saudi Arabia', 'Medina, Saudi Arabia', 'Dammam, Saudi Arabia', 'Kuwait City, Kuwait', 'Doha, Qatar',
    'Manama, Bahrain', 'Muscat, Oman', 'Tehran, Iran', 'Isfahan, Iran', 'Mashhad, Iran', 'Karaj, Iran',
    'Shiraz, Iran', 'Tabriz, Iran', 'Ankara, Turkey', 'Istanbul, Turkey', 'Izmir, Turkey', 'Bursa, Turkey',
    'Adana, Turkey', 'Gaziantep, Turkey', 'Konya, Turkey', 'Tel Aviv, Israel', 'Jerusalem, Israel', 'Haifa, Israel',

    // Africa
    'Cairo, Egypt', 'Lagos, Nigeria', 'Kinshasa, DR Congo', 'Luanda, Angola', 'Dar es Salaam, Tanzania',
    'Khartoum, Sudan', 'Alexandria, Egypt', 'Abidjan, Côte d\'Ivoire', 'Casablanca, Morocco', 'Cape Town, South Africa',
    'Durban, South Africa', 'Johannesburg, South Africa', 'Pretoria, South Africa', 'Addis Ababa, Ethiopia',
    'Nairobi, Kenya', 'Kampala, Uganda', 'Dakar, Senegal', 'Bamako, Mali', 'Ouagadougou, Burkina Faso',
    'Conakry, Guinea', 'Freetown, Sierra Leone', 'Monrovia, Liberia', 'Accra, Ghana', 'Lomé, Togo',

    // Australia & Oceania
    'Sydney, Australia', 'Melbourne, Australia', 'Brisbane, Australia', 'Perth, Australia', 'Adelaide, Australia',
    'Gold Coast, Australia', 'Newcastle, Australia', 'Canberra, Australia', 'Central Coast, Australia', 'Wollongong, Australia',
    'Logan City, Australia', 'Geelong, Australia', 'Hobart, Australia', 'Townsville, Australia', 'Cairns, Australia',
    'Auckland, New Zealand', 'Christchurch, New Zealand', 'Wellington, New Zealand', 'Hamilton, New Zealand',
    'Tauranga, New Zealand', 'Napier-Hastings, New Zealand', 'Dunedin, New Zealand', 'Palmerston North, New Zealand',

    // South America
    'São Paulo, Brazil', 'Rio de Janeiro, Brazil', 'Salvador, Brazil', 'Brasília, Brazil', 'Fortaleza, Brazil',
    'Belo Horizonte, Brazil', 'Manaus, Brazil', 'Curitiba, Brazil', 'Recife, Brazil', 'Porto Alegre, Brazil',
    'Belém, Brazil', 'Goiânia, Brazil', 'Guarulhos, Brazil', 'Campinas, Brazil', 'São Luís, Brazil',
    'Buenos Aires, Argentina', 'Córdoba, Argentina', 'Rosario, Argentina', 'Mendoza, Argentina', 'Tucumán, Argentina',
    'La Plata, Argentina', 'Mar del Plata, Argentina', 'Salta, Argentina', 'Santa Fe, Argentina', 'San Juan, Argentina',
    'Lima, Peru', 'Arequipa, Peru', 'Trujillo, Peru', 'Chiclayo, Peru', 'Huancayo, Peru', 'Piura, Peru',
    'Iquitos, Peru', 'Cusco, Peru', 'Chimbote, Peru', 'Tacna, Peru', 'Bogotá, Colombia', 'Medellín, Colombia',
    'Cali, Colombia', 'Barranquilla, Colombia', 'Cartagena, Colombia', 'Cúcuta, Colombia', 'Soledad, Colombia',
    'Ibagué, Colombia', 'Bucaramanga, Colombia', 'Soacha, Colombia', 'Santiago, Chile', 'Valparaíso, Chile',
    'Concepción, Chile', 'La Serena, Chile', 'Antofagasta, Chile', 'Temuco, Chile', 'Rancagua, Chile',
    'Talca, Chile', 'Arica, Chile', 'Chillán, Chile', 'Caracas, Venezuela', 'Maracaibo, Venezuela',
    'Valencia, Venezuela', 'Barquisimeto, Venezuela', 'Maracay, Venezuela', 'Ciudad Guayana, Venezuela'
  ];

  const filteredCities = globalCities.filter(city =>
    city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLocationSelect = (location: string) => {
    onLocationSelect(location);
    setIsOpen(false);
    setSearchQuery('');
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you would reverse geocode these coordinates
          const mockLocation = `Current Location (${position.coords.latitude.toFixed(2)}, ${position.coords.longitude.toFixed(2)})`;
          onLocationSelect(mockLocation);
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('Location detection failed. Please select manually.');
        }
      );
    } else {
      alert('Geolocation not supported by this browser.');
    }
  };

  const openGoogleMaps = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const mapsUrl = `https://www.google.com/maps/@${latitude},${longitude},15z`;
          window.open(mapsUrl, '_blank');
        },
        (error) => {
          console.error('Error getting location:', error);
          // Open Google Maps without location
          window.open('https://www.google.com/maps', '_blank');
        }
      );
    } else {
      // Fallback to regular Google Maps
      window.open('https://www.google.com/maps', '_blank');
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 border border-gray-600 rounded-lg bg-gray-800 text-white hover:bg-gray-700 transition-colors cursor-pointer"
      >
        <div className="flex items-center">
          <i className="ri-map-pin-line text-blue-400 mr-2"></i>
          <span className="text-sm">
            {selectedLocation || 'Select delivery location'}
          </span>
        </div>
        <i className={`ri-arrow-${isOpen ? 'up' : 'down'}-s-line text-gray-400`}></i>
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-gray-800 border border-gray-600 rounded-lg shadow-xl max-h-80 overflow-hidden">
          <div className="p-3 border-b border-gray-600">
            <div className="relative mb-3">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search city worldwide..."
                className="w-full pl-10 pr-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={getCurrentLocation}
                className="flex items-center p-2 text-blue-400 hover:bg-gray-700 rounded-lg transition-colors cursor-pointer text-sm"
              >
                <i className="ri-gps-line mr-2"></i>
                <span>Use GPS Location</span>
              </button>
              <button
                onClick={openGoogleMaps}
                className="flex items-center p-2 text-green-400 hover:bg-gray-700 rounded-lg transition-colors cursor-pointer text-sm"
              >
                <i className="ri-map-2-line mr-2"></i>
                <span>Open Google Maps</span>
              </button>
            </div>
          </div>

          <div className="max-h-64 overflow-y-auto">
            {filteredCities.slice(0, 50).map((city) => (
              <button
                key={city}
                onClick={() => handleLocationSelect(city)}
                className="w-full flex items-center p-3 text-white hover:bg-gray-700 transition-colors cursor-pointer text-left"
              >
                <i className="ri-building-line text-gray-400 mr-2 flex-shrink-0"></i>
                <span className="text-sm truncate">{city}</span>
              </button>
            ))}
            {filteredCities.length > 50 && (
              <div className="p-3 text-center text-gray-400 text-sm">
                Showing first 50 results. Keep typing to narrow down...
              </div>
            )}
            {filteredCities.length === 0 && searchQuery && (
              <div className="p-3 text-center text-gray-400 text-sm">
                No cities found. Try a different search term.
              </div>
            )}
          </div>

          {/* Global Regions Quick Access */}
          {!searchQuery && (
            <div className="border-t border-gray-600 p-3">
              <p className="text-xs text-gray-400 mb-2 font-bold">Quick Access by Region:</p>
              <div className="grid grid-cols-2 gap-1 text-xs">
                <button
                  onClick={() => setSearchQuery('USA')}
                  className="p-2 text-left text-blue-400 hover:bg-gray-700 rounded cursor-pointer"
                >
                  🇺🇸 United States
                </button>
                <button
                  onClick={() => setSearchQuery('Canada')}
                  className="p-2 text-left text-blue-400 hover:bg-gray-700 rounded cursor-pointer"
                >
                  🇨🇦 Canada
                </button>
                <button
                  onClick={() => setSearchQuery('UK')}
                  className="p-2 text-left text-blue-400 hover:bg-gray-700 rounded cursor-pointer"
                >
                  🇬🇧 United Kingdom
                </button>
                <button
                  onClick={() => setSearchQuery('Germany')}
                  className="p-2 text-left text-blue-400 hover:bg-gray-700 rounded cursor-pointer"
                >
                  🇩🇪 Germany
                </button>
                <button
                  onClick={() => setSearchQuery('Japan')}
                  className="p-2 text-left text-blue-400 hover:bg-gray-700 rounded cursor-pointer"
                >
                  🇯🇵 Japan
                </button>
                <button
                  onClick={() => setSearchQuery('Australia')}
                  className="p-2 text-left text-blue-400 hover:bg-gray-700 rounded cursor-pointer"
                >
                  🇦🇺 Australia
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
