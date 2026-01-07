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
                    "description": "Crispy, golden deep-fried chicken nuggets served piping hot. A childhood favorite that's perfect for sharing.",
                    "historicalContext": "A modern Western fast-food staple that became popular globally in the 1950s, adapted here as a beloved comfort snack.",
                    "picture": "/menu/chicken-nuggets.png",
                    "recommendedAddOns": [{ "name": "Cheese Fries", "price": 8 }],
                    "tags": ["snack", "fried"]
                },
                {
                    "name": "Cheese Fries",
                    "price": 8,
                    "description": "Golden shoestring fries generously drizzled with rich, creamy nacho cheese sauce.",
                    "historicalContext": "The 'Cheesy Fry' originated in the United States, popularly credited to a 1950s Dairy Queen creation, becoming a global diner classic.",
                    "picture": "/menu/cheese-fries.png",
                    "recommendedAddOns": [],
                    "tags": ["snack", "cheese"]
                },
                {
                    "name": "Fries",
                    "price": 6,
                    "description": "Classic salted shoestring fries, fried to a perfect crisp.",
                    "historicalContext": "While contested between Belgium and France, 'French Fries' became a worldwide phenomenon and a standard side dish in Malaysian western food stalls.",
                    "picture": "/menu/fries.png",
                    "recommendedAddOns": [],
                    "tags": ["side", "fried"]
                },
                {
                    "name": "Sambal Balado Ayam Goreng Cheese Fries",
                    "price": 9.5,
                    "description": "A wicked fusion of cheesy fries topped with crispy fried chicken chunks and spicy Indonesian Sambal Balado.",
                    "historicalContext": "A modern nusantara fusion. Sambal Balado hails from Minangkabau cuisine (West Sumatra), traditionally made by stir-frying chilies with lime leaves.",
                    "picture": "/menu/sambal-balado-cheese-fries.png",
                    "recommendedAddOns": [],
                    "tags": ["spicy", "fusion"]
                },
                {
                    "name": "Fried Mantou with Condensed Milk",
                    "price": 9,
                    "description": "Golden fried Chinese steamed buns (Mantou) served with sweet condensed milk for dipping.",
                    "historicalContext": "Mantou dates back to the Three Kingdoms period in China. This fried version with condensed milk is a popular Malaysian seafood restaurant appetizer turned snack.",
                    "picture": "/menu/fried-mantou.png",
                    "recommendedAddOns": [],
                    "tags": ["dessert", "sweet"]
                },
                {
                    "name": "Fried Onion Rings",
                    "price": 9.5,
                    "description": "Sweet onion slices coated in a crispy batter and deep-fried.",
                    "historicalContext": "A classic American diner appetizer, featuring the sweetness of onions contrasted with a savory batter. Popularized by restaurant chains in the 1920s.",
                    "picture": "/menu/onion-rings.png",
                    "recommendedAddOns": [],
                    "tags": ["fried", "snack"]
                },
                {
                    "name": "Spicy Fried Mushroom",
                    "price": 9.5,
                    "description": "Juicy mushrooms battered with a spicy seasoning blend and fried until crunchy.",
                    "historicalContext": "A vegetarian-friendly snack popularized in local night markets (Pasar Malam), adapting the 'spicy fried chicken' flavor profile to mushrooms.",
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
                    "description": "Traditional charcoal-style grilled toast stuffed with a savory egg filling.",
                    "historicalContext": "A staple of the Malaysian 'Kopitiam' (coffee shop) culture since the early 20th century, influenced by Hainanese immigrants and British colonial habits.",
                    "picture": "/menu/roti-bakar-telur.png",
                    "recommendedAddOns": [],
                    "tags": ["local", "roti"]
                },
                {
                    "name": "Telur Separuh Masak",
                    "price": 3,
                    "description": "Two Kampung eggs soft-boiled to perfection, seasoned with soy sauce and white pepper.",
                    "historicalContext": "The quintessential Malaysian breakfast protein, originally introduced by Hainanese cooks to cater to British tastes for soft-boiled eggs.",
                    "picture": "/menu/telur-separuh-masak.png",
                    "recommendedAddOns": [],
                    "tags": ["local", "egg"]
                },
                {
                    "name": "Roti Garlic",
                    "price": 4.5,
                    "description": "Crispy toast slathered with aromatic garlic butter spread.",
                    "historicalContext": "A savory twist on the traditional Roti Bakar, influenced by Western garlic bread but prepared on local hailam bread.",
                    "picture": "/menu/roti-garlic.png",
                    "recommendedAddOns": [],
                    "tags": ["roti"]
                },
                {
                    "name": "Roti Cheese",
                    "price": 6.5,
                    "description": "Toasted bread with a gooey, melted slice of cheddar cheese.",
                    "historicalContext": "A simple yet comforting variation that became popular in school canteens and late-night mamak stalls.",
                    "picture": "/menu/roti-cheese.png",
                    "recommendedAddOns": [],
                    "tags": ["roti", "cheese"]
                },
                {
                    "name": "Roti Telur",
                    "price": 4.5,
                    "description": "Toast coated in beaten egg and pan-fried to a savory golden brown.",
                    "historicalContext": "Known locally as 'Roti French' or 'French Toast', this is a localized version of the European dish, often eaten with chili sauce.",
                    "picture": "/menu/roti-telur.png",
                    "recommendedAddOns": [],
                    "tags": ["roti", "egg"]
                },
                {
                    "name": "Roti Biscoff",
                    "price": 6,
                    "description": "Crispy toast generously spread with caramelized Lotus Biscoff biscuit spread.",
                    "historicalContext": "A trendy addition from the 2020s, reflecting the global explosion of Biscoff popularity in desserts and cafe culture.",
                    "picture": "/menu/roti-biscoff.png",
                    "recommendedAddOns": [],
                    "tags": ["dessert", "sweet"]
                },
                {
                    "name": "Roti Biscoff Cheese",
                    "price": 8,
                    "description": "The ultimate sweet & savory combo: Biscoff spread meets melted cheese on toast.",
                    "historicalContext": "A 'pisang goreng cheese' inspired innovation—combining sweet trendy spreads with savory cheese is a uniquely modern Malaysian obsession.",
                    "picture": "/menu/roti-biscoff-cheese.png",
                    "recommendedAddOns": [],
                    "tags": ["dessert", "sweet"]
                },
                {
                    "name": "Roti Oreo",
                    "price": 6,
                    "description": "Toast topped with crushed Oreo cookies and sweet condensed milk.",
                    "historicalContext": "A favorite for kids and those with a sweet tooth, adapting the world's most popular cookie into a local teatime snack.",
                    "picture": "/menu/roti-oreo.png",
                    "recommendedAddOns": [],
                    "tags": ["dessert", "sweet"]
                },
                {
                    "name": "Roti Oreo Cheese",
                    "price": 8,
                    "description": "Toast with crushed Oreos and melted cheese.",
                    "historicalContext": "Another experimental fusion from the modern 'gorpis' (goreng pisang) cheese trend, mixing chocolatey crunch with creamy saltiness.",
                    "picture": "/menu/roti-oreo-cheese.png",
                    "recommendedAddOns": [],
                    "tags": ["dessert", "sweet"]
                },
                {
                    "name": "Roti Sarang Burung",
                    "price": 5.5,
                    "description": "A ring of toasted bread housing two perfectly cooked sunny-side-up eggs.",
                    "historicalContext": "Traditionally a 'Roti Canai' variation, this toast version mimics the 'bird's nest' look. The concept went viral in Malaysia around 2020.",
                    "picture": "/menu/roti-sarang-burung.png",
                    "recommendedAddOns": [],
                    "tags": ["roti", "egg"]
                },
                {
                    "name": "Roti Sarang Burung Special",
                    "price": 7.5,
                    "description": "Roti Sarang Burung upgraded with savory toppings like minced meat or sausage.",
                    "historicalContext": "An indulgent upgrade to the viral trend, turning a snack into a hearty meal.",
                    "picture": "/menu/roti-sarang-burung-special.png",
                    "recommendedAddOns": [],
                    "tags": ["roti", "special"]
                },
                {
                    "name": "Roti Campur Special",
                    "price": 5.5,
                    "description": "A mix-and-match toast platter fitting for the indecisive eater.",
                    "historicalContext": "Embodying the Malaysian spirit of 'Campur' (mixed), allowing diners to sample multiple flavors in one sitting.",
                    "picture": "/menu/roti-campur-special.png",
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
                    "description": "Succulent chicken skewers marinated in lemongrass and turmeric, grilled over charcoal.",
                    "historicalContext": "Originating from Java (Sate) and inspired by Indian kebabs, Satay is Malaysia's most famous grilled dish, traditionally served with peanut sauce.",
                    "picture": "/menu/satay-ayam.png",
                    "recommendedAddOns": [{ "name": "Nasi Impit", "price": 2.5 }],
                    "tags": ["grilled", "traditional"]
                },
                {
                    "name": "Satay Ayam Buttermilk Percik",
                    "price": 2,
                    "unit": "per stick (min 3)",
                    "description": "Chicken satay doused in a creamy, spiced Buttermilk Percik sauce.",
                    "historicalContext": "A fusion of the Kelantanese 'Ayam Percik' (coconut milk bbq sauce) and the modern Malaysian love for Buttermilk sauce.",
                    "picture": "/menu/satay-ayam.png",
                    "recommendedAddOns": [],
                    "tags": ["grilled", "fusion"]
                },
                {
                    "name": "Satay Ayam Sambal Kicap",
                    "price": 2,
                    "unit": "per stick (min 3)",
                    "description": "Grilled chicken satay served with a spicy, savory soy sauce dip (Sambal Kicap).",
                    "historicalContext": "A Johor specialty style, where satay is dipped in a dark, spicy soy sauce instead of the traditional peanut sauce.",
                    "picture": "/menu/satay-ayam.png",
                    "recommendedAddOns": [],
                    "tags": ["grilled", "spicy"]
                },
                {
                    "name": "Satay Ayam 3 Kind Set",
                    "price": 21,
                    "description": "A tasting platter of original, percik, and sambal kicap satay (10 sticks total) + Nasi Impit.",
                    "historicalContext": "The perfect way to experience the evolution of Satay from traditional Java roots to modern Malaysian fusion.",
                    "picture": "/menu/satay-3-kind.png",
                    "recommendedAddOns": [],
                    "tags": ["combo"]
                },
                {
                    "name": "Nasi Impit",
                    "price": 3,
                    "description": "Compressed rice cubes, perfect for dipping in peanut sauce.",
                    "historicalContext": "Originally a way to preserve rice, 'Nasi Himpit' is traditionally served during Hari Raya and is the inseparable best friend of Satay.",
                    "picture": "/menu/nasi-impit.png",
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
                    "description": "Juicy grilled boneless chicken thigh served with fries, coleslaw, and black pepper sauce.",
                    "historicalContext": "A staple of 'Malaysian Western' cuisine, dating back to Hainanese chefs who adapted British chops for local palates during the colonial era.",
                    "picture": "/menu/grilled-chicken-chop.png",
                    "recommendedAddOns": [],
                    "tags": ["western", "grilled"]
                },
                {
                    "name": "Original Fried Chicken Chop",
                    "price": 12.9,
                    "description": "Deep-fried breaded chicken thigh, crispy on the outside and tender inside.",
                    "historicalContext": "The deep-fried version of the colonial Chicken Chop, modernized with crispy batter to suit the Malaysian love for fried chicken.",
                    "picture": "/menu/spicy-fried-chicken-chop.png",
                    "recommendedAddOns": [],
                    "tags": ["western", "fried"]
                },
                {
                    "name": "Spicy Fried Chicken Chop",
                    "price": 12.9,
                    "description": "Crispy chicken chop dusted with a fiery blend of chili and spices.",
                    "historicalContext": "A local evolution of the Western chop, incorporating local 'Pedas' (spicy) flavor profiles similar to spicy fried chicken chains.",
                    "picture": "/menu/spicy-fried-chicken-chop.png",
                    "recommendedAddOns": [],
                    "tags": ["western", "spicy"]
                },
                {
                    "name": "Crispy Fish Fillet",
                    "price": 12.9,
                    "description": "Golden battered dory fish fillet served with tartar sauce and fries.",
                    "historicalContext": "Inspired by the British 'Fish and Chips', a dish popularized by colonial presence and now a standard item in Malaysian western stalls.",
                    "picture": "/menu/crispy-fish-fillet.png",
                    "recommendedAddOns": [],
                    "tags": ["western", "fish"]
                },
                {
                    "name": "Grilled Australia Lamb Shoulder Chop",
                    "price": 25.9,
                    "description": "Premium Australian lamb shoulder grilled to perfection with aromatic herbs.",
                    "historicalContext": "Lamb has long been a premium protein in Malaysia. This dish represents the 'upscale' side of Malaysian street western food.",
                    "picture": "/menu/grilled-australia-lamb-shoulder-chop.png",
                    "recommendedAddOns": [],
                    "tags": ["western", "lamb"]
                },
                {
                    "name": "Spicy Fried Chicken & Fish Combo",
                    "price": 22.9,
                    "description": "The best of both worlds: Spicy Chicken Chop meets Crispy Fish Fillet.",
                    "historicalContext": "A 'Surf and Turf' platter for the hungry diner, combining the most popular fried items on the menu.",
                    "picture": "/menu/spicy-fried-chicken-fish-combo.png",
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
                    "description": "Spaghetti tossed in a rich, basil-infused creamy green pesto sauce.",
                    "historicalContext": "Pesto originates from Genoa, Italy. This creamy variation is a popular adaptation in Asia, smoothing out the strong basil flavor for local palates.",
                    "picture": "/menu/creamy-pesto-spaghetti.png",
                    "recommendedAddOns": [],
                    "tags": ["pasta"]
                },
                {
                    "name": "Creamy Carbonara Spaghetti",
                    "price": 14.5,
                    "description": "Classic spaghetti in a rich white cream sauce with chicken ham and mushrooms.",
                    "historicalContext": "While traditional Italian Carbonara uses egg and cheese, the Malaysian 'Carbonara' is famously creamy and milky, a comfort food evolution.",
                    "picture": "/menu/chicken-carbonara.png",
                    "recommendedAddOns": [],
                    "tags": ["pasta"]
                },
                {
                    "name": "Aglio Olio Spaghetti",
                    "price": 14.5,
                    "description": "Spaghetti sautéed with garlic, olive oil, dried chili flakes, and herbs.",
                    "historicalContext": "A Naples classic (Aglio e Olio). In Malaysia, it's often made significantly spicier and includes meat, departing from the simple garlic-oil original.",
                    "picture": "/menu/aglio-olio-spaghetti.png",
                    "recommendedAddOns": [],
                    "tags": ["pasta", "spicy"]
                },
                {
                    "name": "Tomato Bolognese Spaghetti",
                    "price": 14.5,
                    "description": "Spaghetti served with a hearty, savory tomato and minced chicken meat sauce.",
                    "historicalContext": "Based on the Ragu alla Bolognese from Bologna. The local version typically uses chicken or beef and a sweeter tomato base.",
                    "picture": "/menu/tomato-bolognese-spaghetti.png",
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
                    "description": "Fragrant Chinese-style fried rice with egg, mixed vegetables, and chicken.",
                    "historicalContext": "A non-spicy fried rice variant (Yangzhou Fried Rice) brought by Chinese immigrants, known for its 'Wok Hei' (breath of the wok).",
                    "picture": "/menu/nasi-goreng-cina.png",
                    "recommendedAddOns": [],
                    "tags": ["rice", "fried"]
                },
                {
                    "name": "Maggi Goreng",
                    "price": 10.5,
                    "description": "Stir-fried Maggi instant noodles with veggies, egg, and tofu.",
                    "historicalContext": "A legendary Mamak shop invention where instant noodles are elevated into a gourmet stir-fry meal. A distinctively Malaysian comfort food.",
                    "picture": "/menu/maggi-goreng.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle", "fried"]
                },
                {
                    "name": "Bihun Singapore",
                    "price": 10.5,
                    "description": "Stir-fried rice enjoyment vermicelli simply seasoned with white pepper and garlic.",
                    "historicalContext": "Despite the name, this white, non-spicy fried noodle dish is a Malaysian staple, often associated with Singapore-style Cantonese cooking.",
                    "picture": "/menu/bihun-singapore.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle", "fried"]
                },
                {
                    "name": "Nasi Goreng Kampung",
                    "price": 10.5,
                    "description": "Spicy 'Village Style' fried rice with anchovies (ikan bilis), kangkung (water spinach), and bird's eye chili.",
                    "historicalContext": "A traditional Malay recipe utilizing local ingredients like anchovies and belacan (shrimp paste) for a punchy, spicy flavor profile.",
                    "picture": "/menu/nasi-goreng-kampung.png",
                    "recommendedAddOns": [],
                    "tags": ["rice", "spicy"]
                },
                {
                    "name": "Indomie Double",
                    "price": 10.5,
                    "description": "Two packs of Indomie Mi Goreng served with a fried egg and condiments.",
                    "historicalContext": "Indomie is an Indonesian cultural icon. The 'Double' order is a universial standard for hungry students and late-night eaters.",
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
                    "description": "Hand-pulled noodles served in a rich, aromatic curry soup.",
                    "historicalContext": "Mee Tarik (Hand-pulled noodle) originates from the Hui Muslims of China (Lanzhou Lamian), now popularized in Malaysia by Chinese-Muslim restaurants.",
                    "picture": "/menu/mee-tarik-kari-biasa.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle", "curry"]
                },
                {
                    "name": "Mee Tarik Kari Sambal Sotong",
                    "price": 14.5,
                    "description": "Curry hand-pulled noodles topped with spicy squid sambal.",
                    "historicalContext": "A uniquely Malaysian fusion, combining the Chinese hand-pulled noodle technique with the local Malay love for spicy Sambal Sotong.",
                    "picture": "/menu/mee-tarik-kari-sambal-sotong.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle", "seafood"]
                },
                {
                    "name": "Spicy Cili Noodle Biasa",
                    "price": 12.5,
                    "description": "Dry-tossed hand-pulled noodles with chili oil and savory minced meat sauce.",
                    "historicalContext": "Inspired by 'Chili Pan Mee' and Chinese oil-spilled noodles, this dry noodle dish highlights the texture of the fresh dough.",
                    "picture": "/menu/spicy-cili-noodle-biasa.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle", "spicy"]
                },
                {
                    "name": "Spicy Cili Noodle Ayam Berempah",
                    "price": 15.5,
                    "description": "Spicy dry noodles served with a piece of signature spiced fried chicken.",
                    "historicalContext": "The ultimate protein upgrade to the spicy noodle bowl, featuring the Malaysian favorite Ayam Berempah.",
                    "picture": "/menu/spicy-cili-noodle-ayam-berempah.png",
                    "recommendedAddOns": [],
                    "tags": ["noodle", "chicken"]
                },
                {
                    "name": "Laksa Utara",
                    "price": 10.9,
                    "description": "Rice noodles in a thick, sour, and spicy fish broth garnished with cucumber, onions, and mint.",
                    "historicalContext": "Hailing from Kedah and Perlis, Laksa Utara is defined by its use of fresh mackerel (ikan kembung) and asam gelugur for a tangy, savory fish gravy sans coconut milk.",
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
                    "description": "Fragrant coconut rice served with crispy spiced fried chicken, sambal, anchovies, peanuts, and cucumber.",
                    "historicalContext": "Nasi lemak originated among Malay farmers before the colonial era as a filling meal made from coconut rice to sustain long working hours. Over time, it evolved into Malaysia’s national dish with various toppings reflecting regional influences.",
                    "picture": "/menu/nasi-lemak-ayam-goreng-berempah.png",
                    "recommendedAddOns": [],
                    "tags": ["rice", "traditional"]
                },
                {
                    "name": "Nasi Lemak Ayam Rendang",
                    "price": 13,
                    "description": "Nasi Lemak paired with tender chicken slow-cooked in rich toasted coconut paste (kerisik) and spices.",
                    "historicalContext": "Rendang originates from the Minangkabau people of West Sumatra. The 'Marandang' slow-cooking technique was historically used to preserve meat for long journeys.",
                    "picture": "/menu/nasi-lemak-ayam-rendang.png",
                    "recommendedAddOns": [],
                    "tags": ["rice", "rendang"]
                },
                {
                    "name": "Nasi Lemak Sambal Sotong",
                    "price": 13,
                    "description": "Nasi Lemak served with tender squid cooked in a spicy, savory chili gravy.",
                    "historicalContext": "Sambal Sotong is a maritime favorite. The use of dried chilies in sambal predates colonial times, a testament to the region's love for heat.",
                    "picture": "/menu/nasi-lemak-sambal-sotong.png",
                    "recommendedAddOns": [],
                    "tags": ["rice", "seafood"]
                },
                {
                    "name": "Nasi Lemak Sambal Kerang",
                    "price": 12.5,
                    "description": "Nasi Lemak topped with spicy cockles (blood clams) in sambal.",
                    "historicalContext": "'Kerang' (Cockles) have been a key protein source in the Malay peninsula for centuries. A classic Nasi Lemak accompaniment often found in roadside stalls.",
                    "picture": "/menu/nasi-lemak-sambal-kerang.png",
                    "recommendedAddOns": [],
                    "tags": ["rice", "seafood"]
                }
            ]
        },
        {
            "category": "Drinks",
            "items": [
                // Kopi Series
                { "name": "Kopi O", "price": "3.00 / 4.00", "description": "Traditional thick black coffee roast with sugar (No milk).", "historicalContext": "Traditional Malaysian coffee beans are roasted with margarine and sugar, giving them a unique caramelized, dark profile unlike Western roast.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["coffee"] },
                { "name": "Kopi Butter", "price": "4.50 / 5.50", "description": "Rich black coffee served with a slice of butter melting on top.", "historicalContext": "Known as 'Kopi Gu You', this Hainanese tradition adds butter to smooth out the harsh notes of robusta coffee.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["coffee"] },
                { "name": "Nescafe", "price": "4.50 / 5.50", "description": "Creamy Nescafe with sweetened condensed milk.", "historicalContext": "Nescafe became a household name in Malaysia post-WWII, often preferred for its milder taste compared to local Kopi.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["coffee"] },
                { "name": "Nescafe O", "price": "3.50 / 4.50", "description": "Black Nescafe with sugar.", "historicalContext": "The 'O' stands for 'O-kosong' (black/zero), referring to coffee without milk.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["coffee"] },
                // Teh Series
                { "name": "Teh Tarik", "price": "3.50 / 4.50", "description": "Frothy milk tea 'pulled' to perfection.", "historicalContext": "Created by Indian-Muslim immigrants who 'pulled' tea between two mugs to aerate it, creating a smooth creamy texture and frothy head.", "picture": "/menu/teh-tarik.png", "recommendedAddOns": [], "tags": ["tea"] },
                { "name": "Teh Halia", "price": 4, "description": "Hot milk tea infused with spicy ginger juice.", "historicalContext": "A popular 'wind-dispelling' drink in traditional medicine, often consumed on rainy days or after a heavy meal.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["tea"] },
                { "name": "Teh Ais", "price": 4.5, "description": "Sweet milk tea poured over ice.", "historicalContext": "The refreshing iced version of the national drink, essential for Malaysia's hot tropical weather.", "picture": "/menu/teh-tarik.png", "recommendedAddOns": [], "tags": ["tea"] },
                { "name": "Teh O", "price": "3.50 / 4.50", "description": "Black tea with sugar.", "historicalContext": "A simpler tea option, highlighting the local tea dust's strong, tannic flavor.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["tea"] },
                { "name": "Teh C", "price": "3.50 / 4.50", "description": "Tea with evaporated milk and sugar.", "historicalContext": "The 'C' refers to 'Carnation' brand evaporated milk. Smoother and less sweet than Teh Tarik (which uses condensed milk).", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["tea"] },
                { "name": "Teh O Limau", "price": "3.50 / 4.50", "description": "Black tea with a splash of zesty lime.", "historicalContext": "The local version of lemon tea, using the ubiquitous Kalamansi lime (Limau Kasturi) for a unique floral citrus kick.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["tea"] },
                { "name": "Iced Lemon Tea", "price": "3.50 / 5.00", "description": "Classic chilled lemon tea.", "historicalContext": "A western classic adopted into every Malaysian menu, often made with fresh lemon slices.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["tea"] },
                // Others
                { "name": "Barli", "price": "3.50 / 4.00", "description": "Boiled pearl barley drink, served with the grains.", "historicalContext": "Traditionally believed to have 'cooling' properties (Liang Teh) in Chinese medicine to counteract body heat.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Limau", "price": "3.50 / 4.00", "description": "Fresh lime juice with sugar water.", "historicalContext": "Made from Limau Kasturi, a hybrid citrus native to the Philippines and Malaysia, prized for its tartness.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Limau Asam Boi Ais", "price": 5.5, "description": "Iced lime juice with salted preserved plums (Asam Boi).", "historicalContext": "The addition of 'Asam Boi' (dried salted plum) creates a thirst-quenching balance of sweet, sour, and salty.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Sirap Ais", "price": 3.5, "description": "Iced Rose Syrup drink.", "historicalContext": "A festive Malay drink made from rose essence, traditionally served at weddings and Kenduri (feasts).", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Sirap Limau Ais", "price": 4.5, "description": "Rose syrup drink with a squeeze of lime.", "historicalContext": "The lime adds a refreshing acidity that cuts through the floral sweetness of the rose syrup.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Sirap Barli Limau Ais", "price": 5, "description": "A mix of rose syrup, barley water, and lime.", "historicalContext": "A colourful 'mixed' drink combining three popular refreshers into one cup.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Sirap Bandung Ais", "price": 4.5, "description": "Rose syrup mixed with condensed/evaporated milk.", "historicalContext": "'Bandung' means 'mixed' or 'pairs' in Malay. This pink drink is a colonial-era adaptation of Indian Rose Milk.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Sirap Lychee Ais", "price": 6.5, "description": "Rose syrup drink with whole lychee fruits.", "historicalContext": "An upgrade to the standard sirap, adding the chewy texture of canned lychees, a popular festive treat.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Soya", "price": 5, "description": "Fresh soy bean milk.", "historicalContext": "A staple protein drink in Chinese culture, popularly sold fresh in markets and passed down for generations.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["drink"] },
                { "name": "Milo", "price": "4.50 / 5.50", "description": "Nestle Milo chocolate malt drink.", "historicalContext": "Introduced by the British, Malaysia is now one of the world's largest consumers of Milo. It's practically a national beverage.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["chocolate"] },
                { "name": "Milo Kosong", "price": 6, "description": "Thick Milo drink without added milk/sugar.", "historicalContext": "For the hardcore Milo fan who wants the pure malt taste without the extra sweetness of condensed milk.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["chocolate"] },
                { "name": "Mineral Water", "price": 3.5, "description": "Bottled Mineral Water.", "historicalContext": "Essential hydration.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["water"] },
                // Juices
                { "name": "Fresh Watermelon Juice", "price": 8.5, "description": "Freshly blended watermelon juice.", "historicalContext": "Watermelon flourishes in Malaysia's tropical climate, making this one of the most readily available and refreshing juices.", "picture": "/menu/watermelon-juice.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Watermelon Juice (No Ice)", "price": 10, "description": "Pure blended watermelon without ice dilution.", "historicalContext": "100% fruit goodness.", "picture": "/menu/watermelon-juice.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Apple Juice", "price": 9, "description": "Freshly pressed green/red apple juice.", "historicalContext": "A classic juicer staple.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Apple Juice (No Ice)", "price": 11, "description": "Pure apple juice.", "historicalContext": "Full vitamin dose.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Orange Juice", "price": 9, "description": "Freshly squeezed orange juice.", "historicalContext": "Classic Vitamin C booster.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Orange Juice (No Ice)", "price": 11, "description": "Pure squeezed orange juice.", "historicalContext": "Concentrated sunshine.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Coconut Juice", "price": 6, "description": "Refreshing coconut water served in a cup.", "historicalContext": "Nature's isotonic drink. Malaya was once synonymous with coconut plantations.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Coconut Juice (No Ice)", "price": 7.5, "description": "Pure coconut water.", "historicalContext": "Undiluted hydration.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                { "name": "Fresh Whole Coconut", "price": 7.5, "description": "Served in the whole shell.", "historicalContext": "The authentic tropical experience.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["juice"] },
                // Slushy
                { "name": "Lemonade Slushy", "price": 6.5, "description": "Icy pitted lemonade blend.", "historicalContext": "Modern ice-blended refresher.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["slushy"] },
                { "name": "Watermelon Lemonade Slushy", "price": 8, "description": "Frozen blend of watermelon and zesty lemonade.", "historicalContext": "Fruit fusion slush.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["slushy"] },
                { "name": "Lychee Lemonade Slushy", "price": 7.5, "description": "Frozen lemonade with sweet lychee bits.", "historicalContext": "Tropical twist on the classic slush.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["slushy"] },
                { "name": "Asam Boi Lemonade Slushy", "price": 7.5, "description": "Tangy lemonade slush infused with salted plum.", "historicalContext": "The 'Asam Boi' flavor profile adapted into a modern frozen treat.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["slushy"] },
                { "name": "Iced Tea Lemonade Slushy", "price": 5.5, "description": "Frozen 'Arnold Palmer' style tea lemonade.", "historicalContext": "Refreshing tea-citrus blend.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["slushy"] },
                { "name": "Sirap Rose Lemonade Slushy", "price": 5.5, "description": "Frozen rose syrup lemonade.", "historicalContext": "A floral and tart frozen delight.", "picture": "/menu/coming-soon.png", "recommendedAddOns": [], "tags": ["slushy"] }
            ]
        },
        {
            "category": "Promotions",
            "notes": "Limited time offers. T&C apply.",
            "items": [
                {
                    "name": "Lunch Promo Set",
                    "price": "10.90 - 14.50",
                    "description": "Mon-Fri 11:30am-2:30pm. Choice of Main + 1 Drink (Teh O Ais/Sirap Ais/Water Refillable).",
                    "historicalContext": "Designed for the busy office crowd looking for a quick, value-for-money meal.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["promo", "lunch"]
                },
                {
                    "name": "Lepak Happy Hour (8pm-2am)",
                    "price": "Special",
                    "description": "Daily Rotating Offers: Mon 50% Slushy, Tue 50% Roti Oreo, Thu Free Side w/ Nasi Lemak, etc.",
                    "historicalContext": "'Lepak' is the Malaysian art of chilling out. These promos fuel late-night hangout sessions.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["promo", "dinner"]
                },
                {
                    "name": "Buy 1 Free 1 (Special Hours)",
                    "price": "Promo",
                    "description": "Basic Nasi Lemak OR Wear Liverpool Jersey Fri-Sun >9pm.",
                    "historicalContext": "A tribute to the owner's passion for football—specifically Liverpool FC.",
                    "picture": "/menu/coming-soon.png",
                    "recommendedAddOns": [],
                    "tags": ["promo", "liverpool"]
                }
            ]
        }
    ]
}

export default menuData;