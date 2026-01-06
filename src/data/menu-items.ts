export interface AddOn {
    name: string;
    price: number;
}

export interface MenuItem {
    name: string;
    price: number;
    unit?: string;
    description: string;
    historicalContext: string;
    picture: string;
    recommendedAddOns: AddOn[];
    tags: string[];
}

export interface MenuCategory {
    category: string;
    availability?: string;
    notes?: string;
    items: MenuItem[];
}

export interface MenuData {
    currency: string;
    restaurantType: string;
    imageBaseUrl: string;
    menu: MenuCategory[];
}

const menuData: MenuData = {
    "currency": "MYR",
    "restaurantType": "Malaysian Sport Diner",
    "imageBaseUrl": "/menu/",
    "menu": [
        {
            "category": "Snacks & Bites",
            "items": [
                {
                    "name": "Chicken Nuggets",
                    "price": 11,
                    "description": "Crispy deep-fried chicken nuggets.",
                    "historicalContext": "A Western fast-food favorite commonly served in casual diners.",
                    "picture": "/menu/chicken-nuggets.png",
                    "recommendedAddOns": [
                        { "name": "Cheese Fries", "price": 8 },
                        { "name": "Sirap Ais", "price": 3.5 }
                    ],
                    "tags": ["snack", "fried", "chicken"]
                },
                {
                    "name": "Cheese Fries",
                    "price": 8,
                    "description": "Golden fries topped with melted cheese.",
                    "historicalContext": "Popular American diner-style side dish adopted globally.",
                    "picture": "/menu/cheese-fries.png",
                    "recommendedAddOns": [
                        { "name": "Chicken Nuggets", "price": 11 }
                    ],
                    "tags": ["snack", "cheese", "fried"]
                },
                {
                    "name": "Fries",
                    "price": 6,
                    "description": "Classic deep-fried potato fries.",
                    "historicalContext": "One of the most widely consumed side dishes worldwide.",
                    "picture": "/menu/fries.png",
                    "recommendedAddOns": [
                        { "name": "Burnt Cheese Upgrade", "price": 2 }
                    ],
                    "tags": ["side", "fried"]
                },
                {
                    "name": "Sambal Balado Ayam Goreng Cheese Fries",
                    "price": 9.5,
                    "description": "Cheese fries topped with fried chicken and spicy sambal balado.",
                    "historicalContext": "Fusion of Indonesian sambal with Western-style fries.",
                    "picture": "/menu/sambal-balado-cheese-fries.png",
                    "recommendedAddOns": [],
                    "tags": ["spicy", "fusion"]
                },
                {
                    "name": "Fried Mantou with Condensed Milk",
                    "price": 9,
                    "description": "Deep-fried Chinese buns served with sweet condensed milk.",
                    "historicalContext": "A popular Asian café dessert and snack.",
                    "picture": "/menu/fried-mantou.png",
                    "recommendedAddOns": [],
                    "tags": ["dessert", "sweet"]
                },
                {
                    "name": "Fried Onion Rings",
                    "price": 9.5,
                    "description": "Crispy battered onion rings.",
                    "historicalContext": "Classic pub and diner snack originating from Western cuisine.",
                    "picture": "/menu/onion-rings.png",
                    "recommendedAddOns": [],
                    "tags": ["fried", "snack"]
                },
                {
                    "name": "Spicy Fried Mushroom",
                    "price": 9.5,
                    "description": "Crispy fried mushrooms with spicy seasoning.",
                    "historicalContext": "A popular vegetarian-friendly café snack in Malaysia.",
                    "picture": "/menu/spicy-fried-mushroom.png",
                    "recommendedAddOns": [],
                    "tags": ["vegetarian", "spicy"]
                }
            ]
        },
        {
            "category": "Roti Roti",
            "availability": "5:30 PM onward",
            "items": [
                {
                    "name": "Roti Bakar Telur",
                    "price": 5.5,
                    "description": "Grilled bread filled with egg.",
                    "historicalContext": "Traditional Malaysian kopitiam toast.",
                    "picture": "/menu/roti-bakar-telur.png",
                    "recommendedAddOns": [
                        { "name": "Teh Tarik", "price": 3.5 }
                    ],
                    "tags": ["local", "roti"]
                },
                {
                    "name": "Roti Garlic",
                    "price": 4.5,
                    "description": "Garlic-flavored toasted bread.",
                    "historicalContext": "Western-style garlic toast adapted to local cafés.",
                    "picture": "/menu/roti-garlic.png",
                    "recommendedAddOns": [],
                    "tags": ["roti"]
                },
                {
                    "name": "Roti Cheese",
                    "price": 6.5,
                    "description": "Toasted bread with melted cheese.",
                    "historicalContext": "Modern café variation of traditional roti bakar.",
                    "picture": "/menu/roti-cheese.png",
                    "recommendedAddOns": [],
                    "tags": ["roti", "cheese"]
                },
                {
                    "name": "Roti Biscoff Cheese",
                    "price": 8,
                    "description": "Toast with Biscoff spread and cheese.",
                    "historicalContext": "Modern dessert-inspired roti popular among youth cafés.",
                    "picture": "/menu/roti-biscoff-cheese.png",
                    "recommendedAddOns": [
                        { "name": "Milo Ais", "price": 5.5 }
                    ],
                    "tags": ["dessert", "sweet"]
                }
            ]
        },
        {
            "category": "Satay",
            "availability": "5:30 PM onward",
            "notes": "Satay does not include nasi impit unless stated.",
            "items": [
                {
                    "name": "Satay Ayam",
                    "price": 2,
                    "unit": "per stick (min 3)",
                    "description": "Grilled marinated chicken skewers with peanut sauce.",
                    "historicalContext": "Traditional Malay dish with Indonesian roots.",
                    "picture": "/menu/satay-ayam.png",
                    "recommendedAddOns": [
                        { "name": "Nasi Impit", "price": 2.5 }
                    ],
                    "tags": ["grilled", "traditional"]
                },
                {
                    "name": "Satay Ayam 3 Kind Set",
                    "price": 21,
                    "description": "Three satay flavor variations served with nasi impit.",
                    "historicalContext": "Modern satay platter for sharing.",
                    "picture": "/menu/satay-3-kind.png",
                    "recommendedAddOns": [],
                    "tags": ["combo"]
                }
            ]
        },
        {
            "category": "Chops & Fillets",
            "availability": "5:30 PM onward",
            "items": [
                {
                    "name": "Grilled Chicken Chop",
                    "price": 12.9,
                    "description": "Grilled chicken thigh with side and sauce.",
                    "historicalContext": "A staple Malaysian café Western dish.",
                    "picture": "/menu/grilled-chicken-chop.png",
                    "recommendedAddOns": [
                        { "name": "Burnt Cheese Upgrade", "price": 2 }
                    ],
                    "tags": ["western", "grilled"]
                },
                {
                    "name": "Spicy Fried Chicken Chop",
                    "price": 12.9,
                    "description": "Crispy fried chicken with spicy coating.",
                    "historicalContext": "Inspired by Southern fried chicken adapted to local spice.",
                    "picture": "/menu/spicy-fried-chicken-chop.png",
                    "recommendedAddOns": [
                        { "name": "Burnt Cheese Upgrade", "price": 2 }
                    ],
                    "tags": ["spicy", "fried"]
                }
            ]
        },
        {
            "category": "Pasta",
            "items": [
                {
                    "name": "Chicken Carbonara Spaghetti",
                    "price": 14.5,
                    "description": "Creamy carbonara pasta served with chicken.",
                    "historicalContext": "Italian pasta adapted into Malaysian café menus.",
                    "picture": "/menu/chicken-carbonara.png",
                    "recommendedAddOns": [
                        { "name": "Garlic Bread", "price": 4.5 }
                    ],
                    "tags": ["pasta", "creamy"]
                }
            ]
        },
        {
            "category": "Nasi Lemak",
            "items": [
                {
                    "name": "Nasi Lemak Ayam Goreng Berempah",
                    "price": 12,
                    "description": "Pandan rice served with spiced fried chicken.",
                    "historicalContext": "Malaysia’s national dish traditionally eaten for breakfast.",
                    "picture": "/menu/nasi-lemak-ayam-berempah.png",
                    "recommendedAddOns": [
                        { "name": "Extra Sambal", "price": 0 }
                    ],
                    "tags": ["traditional", "rice"]
                }
            ]
        },
        {
            "category": "Drinks",
            "items": [
                {
                    "name": "Teh Tarik",
                    "price": 3.5,
                    "description": "Pulled milk tea with frothy texture.",
                    "historicalContext": "Iconic Malaysian drink from mamak culture.",
                    "picture": "/menu/teh-tarik.png",
                    "recommendedAddOns": [],
                    "tags": ["drink", "tea"]
                },
                {
                    "name": "Fresh Watermelon Juice",
                    "price": 8.5,
                    "description": "Fresh blended watermelon juice.",
                    "historicalContext": "Common tropical refreshment in Southeast Asia.",
                    "picture": "/menu/watermelon-juice.png",
                    "recommendedAddOns": [],
                    "tags": ["drink", "fresh"]
                }
            ]
        }
    ]
}

export default menuData;