
'use client';

interface PopularDestinationsProps {
  onDestinationSelect: (destination: string) => void;
}

export default function PopularDestinations({ onDestinationSelect }: PopularDestinationsProps) {
  const popularDestinations = [
    {
      id: 1,
      name: 'Waikiki Beach',
      island: 'Oahu',
      image: 'https://readdy.ai/api/search-image?query=Beautiful%20tropical%20beach%20with%20crystal%20clear%20blue%20water%2C%20white%20sand%2C%20palm%20trees%2C%20paradise%20setting%2C%20vacation%20destination%2C%20Hawaii%20beach%2C%20sunny%20day%2C%20vibrant%20colors%2C%20professional%20photography%2C%20high%20resolution%2C%20stunning%20landscape&width=300&height=200&seq=waikiki&orientation=landscape',
      description: 'Famous beach with shopping and dining',
      searches: '2.1k searches'
    },
    {
      id: 2,
      name: 'Diamond Head',
      island: 'Oahu',
      image: 'https://readdy.ai/api/search-image?query=Diamond%20Head%20crater%20volcano%20mountain%2C%20hiking%20trail%2C%20scenic%20overlook%2C%20Honolulu%20Hawaii%2C%20volcanic%20landscape%2C%20tourist%20destination%2C%20dramatic%20mountain%20peak%2C%20blue%20sky%2C%20tropical%20vegetation%2C%20iconic%20landmark&width=300&height=200&seq=diamond&orientation=landscape',
      description: 'Iconic volcanic crater hike',
      searches: '1.8k searches'
    },
    {
      id: 3,
      name: 'Haleakala National Park',
      island: 'Maui',
      image: 'https://readdy.ai/api/search-image?query=Haleakala%20National%20Park%20Maui%2C%20volcanic%20crater%20landscape%2C%20sunrise%20mountain%20vista%2C%20dramatic%20geological%20formations%2C%20hiking%20trails%2C%20volcanic%20rock%2C%20tropical%20mountain%20scenery%2C%20natural%20wonder%2C%20Hawaii%20national%20park&width=300&height=200&seq=haleakala&orientation=landscape',
      description: 'Stunning sunrise views',
      searches: '1.5k searches'
    },
    {
      id: 4,
      name: 'Honolulu Airport',
      island: 'Oahu',
      image: 'https://readdy.ai/api/search-image?query=Modern%20airport%20terminal%20building%2C%20clean%20architecture%2C%20tropical%20location%2C%20Hawaii%20airport%2C%20professional%20business%20setting%2C%20travel%20hub%2C%20contemporary%20design%2C%20glass%20windows%2C%20bright%20interior%2C%20transportation%20facility&width=300&height=200&seq=airport&orientation=landscape',
      description: 'Main transportation hub',
      searches: '3.2k searches'
    }
  ];

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-lg">
      <h3 className="text-sm font-medium text-gray-700 mb-4">
        <i className="ri-fire-line mr-2"></i>
        Popular Destinations
      </h3>
      
      <div className="grid grid-cols-2 gap-3">
        {popularDestinations.map((destination) => (
          <button
            key={destination.id}
            onClick={() => onDestinationSelect(destination.name)}
            className="relative overflow-hidden rounded-xl bg-gray-50/80 hover:bg-gray-100/80 transition-colors"
          >
            <div className="aspect-video overflow-hidden">
              <img
                src={destination.image}
                alt={destination.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-medium text-gray-800 text-sm">{destination.name}</h4>
                <span className="text-xs text-gray-500">{destination.island}</span>
              </div>
              <p className="text-xs text-gray-600 mb-2">{destination.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{destination.searches}</span>
                <i className="ri-arrow-right-s-line text-gray-400"></i>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
