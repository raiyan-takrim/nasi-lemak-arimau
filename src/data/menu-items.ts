export interface AddOn {
    name: string;
    price: number;
}

export interface MenuItem {
    name: string;
    price: number | string; // Allow string ranges for promos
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
                    "historicalContext": "A Western fast-food favorite.",
                    "picture": "/menu/chicken-nuggets.png",
                    "recommendedAddOns": [{ "name": "Cheese Fries", "price": 8 }],
                    "tags": ["snack", "fried"]
                },
                {
                    "name": "Cheese Fries",
                    "price": 8,
                    "description": "Golden fries topped with melted cheese.",
                    "historicalContext": "Popular American diner-style side.",
                    "picture": "/menu/cheese-fries.png",
                    "recommendedAddOns": [],
                    "tags": ["snack", "cheese"]
                },
                {
                    "name": "Fries",
                    "price": 6,
                    "description": "Classic deep-fried potato fries.",
                    "historicalContext": "Classic side dish.",
                    "picture": "/menu/fries.png",
                    "recommendedAddOns": [],
                    "tags": ["side", "fried"]
                },
                {
                    "name": "Sambal Balado Ayam Goreng Cheese Fries",
                    "price": 9.5,
                    "description": "Fries toped with cheese, fried chicken and sambal balado.",
                    "historicalContext": "Fusion of Indonesian sambal and western fries.",
                    "picture": "/menu/sambal-balado-cheese-fries.png",
                    "recommendedAddOns": [],
                    "tags": ["spicy", "fusion"]
                },
                {
                    "name": "Fried Mantou with Condensed Milk",
                    "price": 9,
                    "description": "Deep-fried buns with sweet milk.",
                    "historicalContext": "Asian dessert snack.",
                    "picture": "/menu/fried-mantou.png",
                    "recommendedAddOns": [],
                    "tags": ["dessert", "sweet"]
                },
                {
                    "name": "Fried Onion Rings",
                    "price": 9.5,
                    "description": "Crispy battered onion rings.",
                    "historicalContext": "Diner staple.",
                    "picture": "/menu/onion-rings.png",
                    "recommendedAddOns": [],
                    "tags": ["fried", "snack"]
                },
                {
                    "name": "Spicy Fried Mushroom",
                    "price": 9.5,
                    "description": "Fried mushrooms with spicy seasoning.",
                    "historicalContext": "Vegetarian spicy snack.",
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
                    "description": "Grilled toast filled with egg.",
                    "historicalContext": "Traditional kopitiam toast.",
                    "picture": "/menu/roti-bakar-telur.png",
                    "recommendedAddOns": [],
                    "tags": ["local", "roti"]
                },
                {
                    "name": "Telur Separuh Masak",
                    "price": 3,
                    "description": "Half-boiled eggs.",
                    "historicalContext": "Classic breakfast protein.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["local", "egg"]
                },
                {
                    "name": "Roti Garlic",
                    "price": 4.5,
                    "description": "Garlic flavored toast.",
                    "historicalContext": "Savoury toast.",
                    "picture": "/menu/roti-garlic.png",
                    "recommendedAddOns": [],
                    "tags": ["roti"]
                },
                {
                    "name": "Roti Cheese",
                    "price": 6.5,
                    "description": "Toast with melted cheese.",
                    "historicalContext": "Cheesy toast.",
                    "picture": "/menu/roti-cheese.png",
                    "recommendedAddOns": [],
                    "tags": ["roti", "cheese"]
                },
                {
                    "name": "Roti Telur",
                    "price": 4.5,
                    "description": "Egg-coated toast.",
                    "historicalContext": "French toast style.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["roti", "egg"]
                },
                {
                    "name": "Roti Biscoff",
                    "price": 6,
                    "description": "Toast with Biscoff spread.",
                    "historicalContext": "Modern sweet toast.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["dessert", "sweet"]
                },
                {
                    "name": "Roti Biscoff Cheese",
                    "price": 8,
                    "description": "Toast with Biscoff and cheese.",
                    "historicalContext": "Sweet and savory mix.",
                    "picture": "/menu/roti-biscoff-cheese.png",
                    "recommendedAddOns": [],
                    "tags": ["dessert", "sweet"]
                },
                {
                    "name": "Roti Oreo",
                    "price": 6,
                    "description": "Toast with Oreo crumbs.",
                    "historicalContext": "Kids favorite.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["dessert", "sweet"]
                },
                {
                    "name": "Roti Oreo Cheese",
                    "price": 8,
                    "description": "Toast with Oreo and cheese.",
                    "historicalContext": "Rich dessert toast.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["dessert", "sweet"]
                },
                {
                    "name": "Roti Sarang Burung",
                    "price": 5.5,
                    "description": "Toast with egg nest.",
                    "historicalContext": "Bird nest style roti.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["roti", "egg"]
                },
                {
                    "name": "Roti Sarang Burung Special",
                    "price": 7.5,
                    "description": "Roti Sarang Burung with extra toppings.",
                    "historicalContext": "Special version.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["roti", "special"]
                },
                {
                    "name": "Roti Campur Special",
                    "price": 5.5,
                    "description": "Mixed flavor toast.",
                    "historicalContext": "Variety toast.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["roti", "special"]
                }
            ]
        },
        {
            "category": "Satay",
            "availability": "5:30 PM onward",
            "items": [
                {
                    "name": "Satay Ayam",
                    "price": 2,
                    "unit": "per stick (min 3)",
                    "description": "Grilled peanut marinated chicken.",
                    "historicalContext": "Traditional skewer.",
                    "picture": "/menu/satay-ayam.png",
                    "recommendedAddOns": [{ "name": "Nasi Impit", "price": 2.5 }],
                    "tags": ["grilled", "traditional"]
                },
                {
                    "name": "Satay Ayam Buttermilk Percik",
                    "price": 2,
                    "unit": "per stick (min 3)",
                    "description": "Satay with buttermilk percik sauce.",
                    "historicalContext": "Fusion satay.",
                    "picture": "/menu/satay-ayam.png",
                    "recommendedAddOns": [],
                    "tags": ["grilled", "fusion"]
                },
                {
                    "name": "Satay Ayam Sambal Kicap",
                    "price": 2,
                    "unit": "per stick (min 3)",
                    "description": "Satay with spicy soy sauce.",
                    "historicalContext": "Spicy soy satay.",
                    "picture": "/menu/satay-ayam.png",
                    "recommendedAddOns": [],
                    "tags": ["grilled", "spicy"]
                },
                {
                    "name": "Satay Ayam 3 Kind Set",
                    "price": 21,
                    "description": "3 variants of satay with nasi impit.",
                    "historicalContext": "Combo platter.",
                    "picture": "/menu/satay-3-kind.png",
                    "recommendedAddOns": [],
                    "tags": ["combo"]
                },
                {
                    "name": "Nasi Impit",
                    "price": 3,
                    "description": "Compressed rice cubes.",
                    "historicalContext": "Satay side dish.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["side"]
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
                    "description": "Grilled chicken with choice of sauce and side.",
                    "historicalContext": "Western staple.",
                    "picture": "/menu/grilled-chicken-chop.png",
                    "recommendedAddOns": [],
                    "tags": ["western", "grilled"]
                },
                {
                    "name": "Original Fried Chicken Chop",
                    "price": 12.9,
                    "description": "Crispy fried chicken chop.",
                    "historicalContext": "Deep fried favorite.",
                    "picture": "/menu/spicy-fried-chicken-chop.png",
                    "recommendedAddOns": [],
                    "tags": ["western", "fried"]
                },
                {
                    "name": "Spicy Fried Chicken Chop",
                    "price": 12.9,
                    "description": "Spicy fried chicken chop.",
                    "historicalContext": "Spicy western.",
                    "picture": "/menu/spicy-fried-chicken-chop.png",
                    "recommendedAddOns": [],
                    "tags": ["western", "spicy"]
                },
                {
                    "name": "Crispy Fish Fillet",
                    "price": 12.9,
                    "description": "Breaded fish fillet.",
                    "historicalContext": "Fish and chips style.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["western", "fish"]
                },
                {
                    "name": "Grilled Australia Lamb Shoulder Chop",
                    "price": 25.9,
                    "description": "Grilled lamb shoulder.",
                    "historicalContext": "Premium western.",
                    "picture": "/menu/lamb-shoulder-chop.png",
                    "recommendedAddOns": [],
                    "tags": ["western", "lamb"]
                },
                {
                    "name": "Spicy Fried Chicken & Fish Combo",
                    "price": 22.9,
                    "description": "Chicken and fish platter.",
                    "historicalContext": "Surf and turf combo.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["western", "combo"]
                }
            ]
        },
        {
            "category": "Pasta",
            "items": [
                {
                    "name": "Creamy Pesto Spaghetti",
                    "price": 16.5,
                    "description": "Spaghetti in pesto sauce.",
                    "historicalContext": "Green italian sauce.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["pasta"]
                },
                {
                    "name": "Creamy Carbonara Spaghetti",
                    "price": 14.5,
                    "description": "Spaghetti in white cream sauce.",
                    "historicalContext": "Creamy favorite.",
                    "picture": "/menu/chicken-carbonara.png",
                    "recommendedAddOns": [],
                    "tags": ["pasta"]
                },
                {
                    "name": "Aglio Olio Spaghetti",
                    "price": 14.5,
                    "description": "Spaghetti with garlic and oil.",
                    "historicalContext": "Spicy oil pasta.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["pasta", "spicy"]
                },
                {
                    "name": "Tomato Bolognese Spaghetti",
                    "price": 14.5,
                    "description": "Spaghetti in tomato meat sauce.",
                    "historicalContext": "Red sauce classic.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["pasta"]
                }
            ]
        },
        {
            "category": "Mee & Nasi Goreng",
            "items": [
                {
                    "name": "Nasi Goreng Cina",
                    "price": 10.5,
                    "description": "Chinese fried rice.",
                    "historicalContext": "Non-spicy fried rice.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["rice", "fried"]
                },
                {
                    "name": "Maggi Goreng",
                    "price": 10.5,
                    "description": "Fried instant noodles.",
                    "historicalContext": "Mamak style.",
                    "picture": "/menu/maggi-goreng.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle", "fried"]
                },
                {
                    "name": "Bihun Singapore",
                    "price": 10.5,
                    "description": "Singapore fried vermicelli.",
                    "historicalContext": "White fried noodles.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle", "fried"]
                },
                {
                    "name": "Nasi Goreng Kampung",
                    "price": 10.5,
                    "description": "Village fried rice.",
                    "historicalContext": "Spicy anchovy fried rice.",
                    "picture": "/menu/nasi-goreng-kampung.png",
                    "recommendedAddOns": [],
                    "tags": ["rice", "spicy"]
                },
                {
                    "name": "Indomie Double",
                    "price": 10.5,
                    "description": "Double portion Indomie.",
                    "historicalContext": "Indonesian favorite.",
                    "picture": "/menu/maggi-goreng.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle"]
                }
            ]
        },
        {
            "category": "Laksa Utara",
            "items": [
                {
                    "name": "Mee Tarik Kari Biasa",
                    "price": 12.5,
                    "description": "Pulled noodles in curry.",
                    "historicalContext": "Hand-pulled curry mee.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle", "curry"]
                },
                {
                    "name": "Mee Tarik Kari Sambal Sotong",
                    "price": 14.5,
                    "description": "Curry noodles with squid.",
                    "historicalContext": "Seafood curry mee.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle", "seafood"]
                },
                {
                    "name": "Spicy Cili Noodle Biasa",
                    "price": 12.5,
                    "description": "Spicy dry noodles.",
                    "historicalContext": "Dry chili pan mee style.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle", "spicy"]
                },
                {
                    "name": "Spicy Cili Noodle Ayam Berempah",
                    "price": 15.5,
                    "description": "Spicy noodles with spiced chicken.",
                    "historicalContext": "Noodle with fried chicken.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle", "chicken"]
                },
                {
                    "name": "Laksa Utara",
                    "price": 10.9,
                    "description": "Northern style laksa.",
                    "historicalContext": "Fish tamarind soup noodle.",
                    "picture": "/menu/laksa-utara.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle", "sour"]
                }
            ]
        },
        {
            "category": "Nasi Lemak",
            "items": [
                {
                    "name": "Nasi Lemak Ayam Goreng Berempah",
                    "price": 12,
                    "description": "Coconut rice with spiced chicken.",
                    "historicalContext": "National dish.",
                    "picture": "/menu/nasi-lemak-ayam-berempah.png",
                    "recommendedAddOns": [],
                    "tags": ["rice", "traditional"]
                },
                {
                    "name": "Nasi Lemak Ayam Rendang",
                    "price": 13,
                    "description": "Nasi Lemak with chicken rendang.",
                    "historicalContext": "Rich coconut chicken.",
                    "picture": "/menu/nasi-lemak-ayam-berempah.png",
                    "recommendedAddOns": [],
                    "tags": ["rice", "rendang"]
                },
                {
                    "name": "Nasi Lemak Sambal Sotong",
                    "price": 13,
                    "description": "Nasi Lemak with squid sambal.",
                    "historicalContext": "Seafood nasi lemak.",
                    "picture": "/menu/nasi-lemak-ayam-berempah.png",
                    "recommendedAddOns": [],
                    "tags": ["rice", "seafood"]
                },
                {
                    "name": "Nasi Lemak Sambal Kerang",
                    "price": 12.5,
                    "description": "Nasi Lemak with cockles.",
                    "historicalContext": "Shellfish nasi lemak.",
                    "picture": "/menu/nasi-lemak-ayam-berempah.png",
                    "recommendedAddOns": [],
                    "tags": ["rice", "seafood"]
                }
            ]
        },
        {
            "category": "Drinks",
            "items": [
                // Kopi Series
                { "name": "Kopi O", "price": "3.00 / 4.00", "description": "Black Coffee (Hot/Cold)", "historicalContext": "Traditional", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["coffee"] },
                { "name": "Kopi Butter", "price": "4.50 / 5.50", "description": "Coffee with Butter (Hot/Cold)", "historicalContext": "Rich butter coffee", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["coffee"] },
                { "name": "Nescafe", "price": "4.50 / 5.50", "description": "Nescafe with Milk (Hot/Cold)", "historicalContext": "Instant coffee", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["coffee"] },
                { "name": "Nescafe O", "price": "3.50 / 4.50", "description": "Black Nescafe (Hot/Cold)", "historicalContext": "Black instant coffee", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["coffee"] },
                // Teh Series
                { "name": "Teh Tarik", "price": "3.50 / 4.50", "description": "Pulled Milk Tea (Hot/Cold)", "historicalContext": "Malaysian classic", "picture": "/menu/teh-tarik.png", "recommendedAddOns": [], "tags": ["tea"] },
                { "name": "Teh Halia", "price": 4, "description": "Ginger Tea (Hot)", "historicalContext": "Warming tea", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["tea"] },
                { "name": "Teh Ais", "price": 4.5, "description": "Iced Milk Tea", "historicalContext": "Cold sweet tea", "picture": "/menu/teh-tarik.png", "recommendedAddOns": [], "tags": ["tea"] },
                { "name": "Teh O", "price": "3.50 / 4.50", "description": "Black Tea (Hot/Cold)", "historicalContext": "Tea without milk", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["tea"] },
                { "name": "Teh C", "price": "3.50 / 4.50", "description": "Tea with Evaporated Milk (Hot/Cold)", "historicalContext": "Smoother tea", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["tea"] },
                { "name": "Teh O Limau", "price": "3.50 / 4.50", "description": "Tea with Lime (Hot/Cold)", "historicalContext": "Citrus tea", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["tea"] },
                { "name": "Iced Lemon Tea", "price": "3.50 / 5.00", "description": "Lemon Tea (Hot/Cold)", "historicalContext": "Western style tea", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["tea"] },
                // Others
                { "name": "Barli", "price": "3.50 / 4.00", "description": "Barley Drink (Hot/Cold)", "historicalContext": "Cooling drink", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Limau", "price": "3.50 / 4.00", "description": "Lime Juice (Hot/Cold)", "historicalContext": "Citrus drink", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Limau Asam Boi Ais", "price": 5.5, "description": "Lime with Preserved Plum Ice", "historicalContext": "Salty sour sweet", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Sirap Ais", "price": 3.5, "description": "Rose Syrup Iced", "historicalContext": "Red drink", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Sirap Limau Ais", "price": 4.5, "description": "Rose Syrup with Lime Iced", "historicalContext": "Tangy rose", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Sirap Barli Limau Ais", "price": 5, "description": "Rose Syrup Barley Lime Iced", "historicalContext": "Complex cooler", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Sirap Bandung Ais", "price": 4.5, "description": "Rose Syrup Milk Iced", "historicalContext": "Milky rose", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Sirap Lychee Ais", "price": 6.5, "description": "Rose Syrup Lychee Iced", "historicalContext": "Fruity rose", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Soya", "price": 5, "description": "Soy Milk", "historicalContext": "Bean milk", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Milo", "price": "4.50 / 5.50", "description": "Milo (Hot/Cold)", "historicalContext": "Malt chocolate", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["chocolate"] },
                { "name": "Milo Kosong", "price": 6, "description": "Milo O (No Milk?)", "historicalContext": "Pure milo", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["chocolate"] },
                { "name": "Mineral Water", "price": 3.5, "description": "Bottled Water", "historicalContext": "Plain water", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["water"] },
                // Juices
                { "name": "Fresh Watermelon Juice", "price": 8.5, "description": "Watermelon Juice", "historicalContext": "Fresh fruit", "picture": "/menu/watermelon-juice.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Watermelon Juice (No Ice)", "price": 10, "description": "Pure Watermelon Juice", "historicalContext": "Pure juice", "picture": "/menu/watermelon-juice.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Apple Juice", "price": 9, "description": "Apple Juice", "historicalContext": "Fresh fruit", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Apple Juice (No Ice)", "price": 11, "description": "Pure Apple Juice", "historicalContext": "Pure juice", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Orange Juice", "price": 9, "description": "Orange Juice", "historicalContext": "Vitamin C", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Orange Juice (No Ice)", "price": 11, "description": "Pure Orange Juice", "historicalContext": "Pure juice", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Coconut Juice", "price": 6, "description": "Coconut Water (Cup)", "historicalContext": "Electrolytes", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Coconut Juice (No Ice)", "price": 7.5, "description": "Coconut Water (Cup, Pure)", "historicalContext": "Pure water", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Whole Coconut", "price": 7.5, "description": "Whole Coconut", "historicalContext": "Tropical", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                // Slushy
                { "name": "Lemonade Slushy", "price": 6.5, "description": "Iced Lemonade Slush", "historicalContext": "Ice blended", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["slushy"] },
                { "name": "Watermelon Lemonade Slushy", "price": 8, "description": "Watermelon Lemonade Slush", "historicalContext": "Fruit blend", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["slushy"] },
                { "name": "Lychee Lemonade Slushy", "price": 7.5, "description": "Lychee Lemonade Slush", "historicalContext": "Fruit blend", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["slushy"] },
                { "name": "Asam Boi Lemonade Slushy", "price": 7.5, "description": "Plum Lemonade Slush", "historicalContext": "Sour sweet", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["slushy"] },
                { "name": "Iced Tea Lemonade Slushy", "price": 5.5, "description": "Tea Lemonade Slush", "historicalContext": "Arnold Palmer slush", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["slushy"] },
                { "name": "Sirap Rose Lemonade Slushy", "price": 5.5, "description": "Rose Lemonade Slush", "historicalContext": "Bandung slush", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["slushy"] }
            ]
        },
        {
            "category": "Promotions",
            "notes": "Limited time offers. T&C apply.",
            "items": [
                {
                    "name": "Lunch Promo Set",
                    "price": "10.90 - 14.50",
                    "description": "Mon-Fri 11:30am-2:30pm. Includes 1 Drink (Teh O Ais/Sirap Ais/Water Refillable).",
                    "historicalContext": "Value lunch set.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["promo", "lunch"]
                },
                {
                    "name": "Lepak Happy Hour (8pm-2am)",
                    "price": "Special",
                    "description": "Daily Rotating Offers: Mon 50% Slushy, Tue 50% Roti Oreo, Thu Free Side w/ Nasi Lemak, etc.",
                    "historicalContext": "Late night specials.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["promo", "dinner"]
                },
                {
                    "name": "Buy 1 Free 1 (Special Hours)",
                    "price": "Promo",
                    "description": "Basic Nasi Lemak OR Wear Liverpool Jersey Fri-Sun >9pm.",
                    "historicalContext": "Boss loves Liverpool.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["promo", "liverpool"]
                }
            ]
        }
    ]
}

export default menuData;