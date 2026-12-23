
const packages = [
    {
        id: 1,
        name: "Bali Tour",
        price: 45000,
        duration: "5 Days / 4 Nights",
        category: "Beach",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=85",

        description: "Experience the beauty of Bali with tropical beaches, ancient temples, scenic rice terraces and unforgettable island adventures.",

        location: "Bali, Indonesia",

        itinerary: [
            {
                day: 1,
                title: "Arrival in Bali",
                description: "Arrive at Bali International Airport and enjoy a comfortable transfer to your hotel.",
                activities: [
                    "Airport pickup and hotel transfer",
                    "Hotel check-in",
                    "Relax at the beach",
                    "Explore nearby local markets"
                ]
            },
            {
                day: 2,
                title: "Uluwatu Temple and Beaches",
                description: "Discover Bali's beautiful coastline and famous cultural attractions.",
                activities: [
                    "Visit Uluwatu Temple",
                    "Explore Padang Padang Beach",
                    "Enjoy scenic ocean views",
                    "Watch the sunset"
                ]
            },
            {
                day: 3,
                title: "Ubud and Rice Terraces",
                description: "Explore Bali's natural beauty, traditional villages and cultural attractions.",
                activities: [
                    "Visit Tegallalang Rice Terraces",
                    "Explore Ubud Art Market",
                    "Visit Tegenungan Waterfall",
                    "Experience Balinese culture"
                ]
            },
            {
                day: 4,
                title: "Island Adventure",
                description: "Enjoy a relaxing day exploring Bali's island attractions.",
                activities: [
                    "Visit Nusa Dua Beach",
                    "Enjoy water activities (optional)",
                    "Explore local shopping areas",
                    "Enjoy a traditional dinner"
                ]
            },
            {
                day: 5,
                title: "Departure",
                description: "Enjoy breakfast and prepare for your return journey.",
                activities: [
                    "Hotel check-out",
                    "Airport transfer",
                    "Departure from Bali"
                ]
            }
        ],

        inclusions: [
            "4 nights hotel accommodation",
            "Daily breakfast",
            "Airport pickup and drop",
            "Sightseeing as mentioned",
            "Local transportation"
        ],

        exclusions: [
            "International flight tickets",
            "Visa charges, if applicable",
            "Personal expenses",
            "Optional adventure activities",
            "Travel insurance"
        ]
    },

    {
        id: 2,
        name: "Kashmir Tour",
        price: 32000,
        duration: "6 Days / 5 Nights",
        category: "Nature",
        image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=85",

        description: "Discover the paradise of Kashmir with beautiful valleys, snow-covered mountains, peaceful lakes and unforgettable landscapes.",

        location: "Kashmir, India",

        itinerary: [
            {
                day: 1,
                title: "Arrival in Srinagar",
                description: "Arrive in Srinagar and enjoy the beautiful surroundings of Dal Lake.",
                activities: [
                    "Airport pickup",
                    "Hotel or houseboat check-in",
                    "Explore Dal Lake",
                    "Enjoy a Shikara ride (optional)"
                ]
            },
            {
                day: 2,
                title: "Srinagar Local Sightseeing",
                description: "Explore the gardens and cultural attractions of Srinagar.",
                activities: [
                    "Visit Mughal Gardens",
                    "Explore Nishat Bagh",
                    "Visit Shalimar Bagh",
                    "Explore local handicraft markets"
                ]
            },
            {
                day: 3,
                title: "Gulmarg Excursion",
                description: "Experience the breathtaking mountain views and beautiful meadows of Gulmarg.",
                activities: [
                    "Drive to Gulmarg",
                    "Enjoy mountain scenery",
                    "Optional Gondola cable car ride",
                    "Explore the local surroundings"
                ]
            },
            {
                day: 4,
                title: "Pahalgam Exploration",
                description: "Discover the scenic beauty of Pahalgam and its beautiful valleys.",
                activities: [
                    "Travel to Pahalgam",
                    "Visit Betaab Valley",
                    "Explore Aru Valley (optional)",
                    "Enjoy riverside views"
                ]
            },
            {
                day: 5,
                title: "Sonamarg Excursion",
                description: "Enjoy the stunning landscapes and mountain views of Sonamarg.",
                activities: [
                    "Travel to Sonamarg",
                    "Enjoy views of snow-covered mountains",
                    "Explore the valley",
                    "Return to Srinagar"
                ]
            },
            {
                day: 6,
                title: "Departure",
                description: "Enjoy breakfast and transfer to the airport.",
                activities: [
                    "Breakfast at hotel",
                    "Hotel check-out",
                    "Airport transfer"
                ]
            }
        ],

        inclusions: [
            "5 nights accommodation",
            "Daily breakfast",
            "Airport transfers",
            "Sightseeing transportation",
            "Local sightseeing as mentioned"
        ],

        exclusions: [
            "Flight tickets",
            "Gondola tickets",
            "Pony rides",
            "Personal expenses",
            "Meals not mentioned"
        ]
    },

    {
        id: 3,
        name: "Dubai Tour",
        price: 55000,
        duration: "4 Days / 3 Nights",
        category: "Luxury",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=85",

        description: "Experience the luxury of Dubai with iconic skyscrapers, desert adventures, modern attractions and beautiful shopping destinations.",

        location: "Dubai, UAE",

        itinerary: [
            {
                day: 1,
                title: "Arrival and Dubai Marina",
                description: "Arrive in Dubai and explore its modern waterfront attractions.",
                activities: [
                    "Airport pickup",
                    "Hotel check-in",
                    "Explore Dubai Marina",
                    "Enjoy Marina Walk"
                ]
            },
            {
                day: 2,
                title: "Dubai City Tour",
                description: "Discover Dubai's famous landmarks and architectural wonders.",
                activities: [
                    "Visit Burj Khalifa",
                    "Explore Dubai Mall",
                    "Watch Dubai Fountain show",
                    "Visit Palm Jumeirah"
                ]
            },
            {
                day: 3,
                title: "Desert Safari Adventure",
                description: "Experience the excitement of Dubai's desert and traditional entertainment.",
                activities: [
                    "Desert dune adventure",
                    "Camel ride (optional)",
                    "Traditional cultural performances",
                    "Desert dinner experience"
                ]
            },
            {
                day: 4,
                title: "Shopping and Departure",
                description: "Enjoy your final morning in Dubai before departure.",
                activities: [
                    "Breakfast at hotel",
                    "Explore local shopping areas",
                    "Hotel check-out",
                    "Airport transfer"
                ]
            }
        ],

        inclusions: [
            "3 nights hotel accommodation",
            "Daily breakfast",
            "Airport transfers",
            "Dubai city tour",
            "Desert safari experience"
        ],

        exclusions: [
            "International flight tickets",
            "UAE visa charges",
            "Burj Khalifa tickets unless specified",
            "Personal shopping expenses",
            "Optional activities"
        ]
    },

    {
        id: 4,
        name: "Goa Tour",
        price: 18000,
        duration: "3 Days / 2 Nights",
        category: "Beach",
        image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=85",

        description: "Enjoy a refreshing beach holiday in Goa with golden beaches, Portuguese heritage, local markets and exciting water activities.",

        location: "Goa, India",

        itinerary: [
            {
                day: 1,
                title: "Arrival and North Goa",
                description: "Arrive in Goa and explore its popular beaches and lively atmosphere.",
                activities: [
                    "Airport or railway station pickup",
                    "Hotel check-in",
                    "Visit Baga Beach",
                    "Explore Calangute Beach"
                ]
            },
            {
                day: 2,
                title: "South Goa Sightseeing",
                description: "Discover peaceful beaches and historic attractions in South Goa.",
                activities: [
                    "Visit Colva Beach",
                    "Explore Basilica of Bom Jesus",
                    "Visit Se Cathedral",
                    "Explore local markets"
                ]
            },
            {
                day: 3,
                title: "Beach Time and Departure",
                description: "Spend a relaxing morning in Goa before heading home.",
                activities: [
                    "Breakfast at hotel",
                    "Enjoy beach activities",
                    "Hotel check-out",
                    "Departure transfer"
                ]
            }
        ],

        inclusions: [
            "2 nights hotel accommodation",
            "Daily breakfast",
            "Pickup and drop",
            "Local sightseeing",
            "Transportation as mentioned"
        ],

        exclusions: [
            "Flight or train tickets",
            "Water sports activities",
            "Personal expenses",
            "Lunch and dinner",
            "Travel insurance"
        ]
    },

    {
        id: 5,
        name: "Maldives Tour",
        price: 85000,
        duration: "5 Days / 4 Nights",
        category: "Beach",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=85",

        description: "Escape to the Maldives for a luxurious island holiday featuring turquoise waters, overwater villas, beautiful beaches and marine adventures.",

        location: "Maldives",

        itinerary: [
            {
                day: 1,
                title: "Arrival in Maldives",
                description: "Arrive in the Maldives and transfer to your island resort.",
                activities: [
                    "Airport arrival",
                    "Speedboat or seaplane transfer as arranged",
                    "Resort check-in",
                    "Relax by the beach"
                ]
            },
            {
                day: 2,
                title: "Island Relaxation",
                description: "Enjoy the peaceful island atmosphere and beautiful tropical scenery.",
                activities: [
                    "Breakfast at resort",
                    "Relax at the beach",
                    "Explore the island",
                    "Enjoy a sunset view"
                ]
            },
            {
                day: 3,
                title: "Water Activities",
                description: "Discover the underwater beauty and marine life of the Maldives.",
                activities: [
                    "Snorkelling (optional)",
                    "Explore coral reefs",
                    "Enjoy water sports (optional)",
                    "Relax at the resort"
                ]
            },
            {
                day: 4,
                title: "Leisure and Resort Experience",
                description: "Enjoy a relaxing day with beautiful ocean views and resort experiences.",
                activities: [
                    "Breakfast with ocean views",
                    "Swimming and relaxation",
                    "Optional spa experience",
                    "Romantic sunset dinner (optional)"
                ]
            },
            {
                day: 5,
                title: "Departure",
                description: "Enjoy breakfast before transferring back to the airport.",
                activities: [
                    "Breakfast at resort",
                    "Resort check-out",
                    "Transfer to airport",
                    "Departure"
                ]
            }
        ],

        inclusions: [
            "4 nights resort accommodation",
            "Daily breakfast",
            "Airport and resort transfers as arranged",
            "Resort facilities",
            "Applicable taxes as specified"
        ],

        exclusions: [
            "International flight tickets",
            "Visa or travel documentation charges",
            "Water sports activities",
            "Personal expenses",
            "Optional excursions"
        ]
    },

    {
        id: 6,
        name: "Manali Tour",
        price: 25000,
        duration: "5 Days / 4 Nights",
        category: "Adventure",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85",

        description: "Explore the mountains of Manali with scenic valleys, snow-covered landscapes, adventure activities and peaceful Himalayan views.",

        location: "Manali, Himachal Pradesh, India",

        itinerary: [
            {
                day: 1,
                title: "Arrival in Manali",
                description: "Arrive in Manali and enjoy the beautiful mountain surroundings.",
                activities: [
                    "Arrival and hotel transfer",
                    "Hotel check-in",
                    "Explore Mall Road",
                    "Enjoy local shopping"
                ]
            },
            {
                day: 2,
                title: "Solang Valley Adventure",
                description: "Discover the scenic beauty and adventure activities of Solang Valley.",
                activities: [
                    "Visit Solang Valley",
                    "Enjoy mountain views",
                    "Optional adventure activities",
                    "Explore nearby attractions"
                ]
            },
            {
                day: 3,
                title: "Rohtang Region Excursion",
                description: "Enjoy the beautiful Himalayan scenery around the Rohtang region, subject to access and weather conditions.",
                activities: [
                    "Explore the Rohtang region if accessible",
                    "Enjoy mountain landscapes",
                    "Photography stops",
                    "Return to Manali"
                ]
            },
            {
                day: 4,
                title: "Local Manali Sightseeing",
                description: "Explore the cultural attractions and natural beauty of Manali.",
                activities: [
                    "Visit Hadimba Temple",
                    "Explore Old Manali",
                    "Visit Vashisht Hot Springs",
                    "Enjoy riverside views"
                ]
            },
            {
                day: 5,
                title: "Departure",
                description: "Enjoy your final morning in the mountains before departure.",
                activities: [
                    "Breakfast at hotel",
                    "Hotel check-out",
                    "Departure transfer"
                ]
            }
        ],

        inclusions: [
            "4 nights hotel accommodation",
            "Daily breakfast",
            "Local sightseeing",
            "Transportation as mentioned",
            "Pickup and drop as arranged"
        ],

        exclusions: [
            "Flight or train tickets",
            "Adventure activity charges",
            "Rohtang permit and transport charges",
            "Personal expenses",
            "Meals not mentioned"
        ]
    }
];

export default packages;
