export default [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 7499,
    originalPrice: 9999,
    offer: "25% OFF",
    warranty: "2 Year Warranty",
    exchange: true,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
    description: "Premium noise cancelling wireless headphones with 30-hour battery life",
    brand: "SoundMax",
    rating: 4.5,
    reviews: [
      {name: "Rahul S.", rating: 5, comment: "Excellent sound quality and battery life!"},
      {name: "Priya M.", rating: 4, comment: "Good headphones, comfortable for long use"}
    ],
    features: ["Active Noise Cancellation", "30-hour battery", "Quick charge", "Bluetooth 5.0"],
    specifications: {
      "Battery Life": "30 hours",
      "Charging Time": "2 hours",
      "Weight": "250g",
      "Connectivity": "Bluetooth 5.0, 3.5mm jack"
    }
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 16599,
    originalPrice: 19999,
    offer: "17% OFF",
    warranty: "1 Year Warranty",
    exchange: true,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
    description: "Fitness tracking smart watch with heart rate monitor and GPS",
    brand: "FitTech",
    rating: 4.7,
    reviews: [
      {name: "Amit K.", rating: 5, comment: "Amazing fitness tracking features!"},
      {name: "Sneha R.", rating: 4, comment: "Great watch, battery lasts long"}
    ],
    features: ["Heart Rate Monitor", "GPS Tracking", "Water Resistant", "Sleep Tracking"],
    specifications: {
      "Display": "1.4 inch AMOLED",
      "Battery Life": "7 days",
      "Water Rating": "5ATM",
      "Sensors": "Heart rate, GPS, Accelerometer"
    }
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 4599,
    originalPrice: 5999,
    offer: "23% OFF",
    warranty: "1 Year Warranty",
    exchange: false,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
    description: "Portable Bluetooth speaker with 360° sound and waterproof design",
    brand: "AudioWave",
    rating: 4.3,
    reviews: [
      {name: "Vikram P.", rating: 4, comment: "Good sound quality for the price"},
      {name: "Anita D.", rating: 5, comment: "Perfect for outdoor parties!"}
    ],
    features: ["360° Sound", "Waterproof IPX7", "12-hour battery", "Voice Assistant"],
    specifications: {
      "Output Power": "20W",
      "Battery Life": "12 hours",
      "Range": "30 meters",
      "Water Rating": "IPX7"
    }
  },
  {
    id: 4,
    name: "Denim Jacket",
    price: 2999,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600",
    description: "Classic blue denim jacket with vintage wash finish",
    brand: "UrbanStyle",
    rating: 4.2,
    features: ["100% Cotton", "Vintage Wash", "Classic Fit", "Button Closure"],
    specifications: {
      "Material": "100% Cotton Denim",
      "Fit": "Regular",
      "Care": "Machine wash cold",
      "Sizes": "S, M, L, XL, XXL"
    }
  },
  {
    id: 5,
    name: "Sneakers",
    price: 5499,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600",
    description: "Comfortable running sneakers with cushioned sole",
    brand: "RunFast",
    rating: 4.6,
    features: ["Cushioned Sole", "Breathable Mesh", "Lightweight", "Non-slip Grip"],
    specifications: {
      "Upper Material": "Mesh & Synthetic",
      "Sole": "EVA Foam",
      "Weight": "280g per shoe",
      "Sizes": "6-12 UK"
    }
  },
  {
    id: 6,
    name: "Leather Bag",
    price: 3999,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
    description: "Genuine leather crossbody bag with adjustable strap",
    brand: "LeatherCraft",
    rating: 4.4,
    features: ["Genuine Leather", "Adjustable Strap", "Multiple Pockets", "Magnetic Closure"],
    specifications: {
      "Material": "100% Genuine Leather",
      "Dimensions": "25cm x 20cm x 8cm",
      "Strap Length": "Adjustable 80-140cm",
      "Closure": "Magnetic flap"
    }
  },
  {
    id: 7,
    name: "Gaming Laptop",
    price: 89999,
    originalPrice: 109999,
    offer: "18% OFF",
    warranty: "3 Year Warranty",
    exchange: true,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600",
    description: "High-performance gaming laptop with RTX graphics",
    brand: "GameMax",
    rating: 4.8,
    reviews: [
      {name: "Rohan T.", rating: 5, comment: "Best gaming laptop for the price!"},
      {name: "Kavya L.", rating: 5, comment: "Runs all games smoothly, highly recommended"}
    ],
    features: ["RTX 4060", "16GB RAM", "512GB SSD", "144Hz Display"],
    specifications: {
      "Processor": "Intel i7-12700H",
      "Graphics": "RTX 4060 8GB",
      "RAM": "16GB DDR4",
      "Storage": "512GB NVMe SSD"
    }
  },
  {
    id: 8,
    name: "Wireless Mouse",
    price: 1299,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600",
    description: "Ergonomic wireless mouse with precision tracking",
    brand: "TechPro",
    rating: 4.1,
    features: ["Wireless", "Ergonomic Design", "Precision Tracking", "Long Battery"],
    specifications: {
      "DPI": "1600",
      "Battery Life": "12 months",
      "Connectivity": "2.4GHz Wireless",
      "Range": "10 meters"
    }
  },
  {
    id: 9,
    name: "Mechanical Keyboard",
    price: 6999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600",
    description: "RGB mechanical keyboard with blue switches",
    brand: "KeyMaster",
    rating: 4.6,
    features: ["Blue Switches", "RGB Backlight", "Anti-ghosting", "USB-C"],
    specifications: {
      "Switch Type": "Mechanical Blue",
      "Backlight": "RGB",
      "Layout": "Full Size",
      "Connection": "USB-C"
    }
  },
  {
    id: 10,
    name: "Smartphone",
    price: 24999,
    originalPrice: 29999,
    offer: "17% OFF",
    warranty: "2 Year Warranty",
    exchange: true,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
    description: "Latest smartphone with triple camera and 5G",
    brand: "PhoneTech",
    rating: 4.5,
    reviews: [
      {name: "Arjun M.", rating: 4, comment: "Great camera quality and battery life"},
      {name: "Deepika S.", rating: 5, comment: "Fast performance, love the 5G speed!"}
    ],
    features: ["Triple Camera", "5G Ready", "128GB Storage", "Fast Charging"],
    specifications: {
      "Display": "6.1 inch OLED",
      "Camera": "48MP Triple",
      "Storage": "128GB",
      "Battery": "4000mAh"
    }
  },
  {
    id: 11,
    name: "Tablet",
    price: 18999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600",
    description: "10-inch tablet perfect for work and entertainment",
    brand: "TabletPro",
    rating: 4.3,
    features: ["10-inch Display", "8GB RAM", "256GB Storage", "Stylus Support"],
    specifications: {
      "Display": "10.1 inch IPS",
      "RAM": "8GB",
      "Storage": "256GB",
      "OS": "Android 13"
    }
  },
  {
    id: 12,
    name: "Fitness Tracker",
    price: 3499,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600",
    description: "Advanced fitness tracker with health monitoring",
    brand: "FitBand",
    rating: 4.2,
    features: ["Heart Rate", "Sleep Tracking", "Waterproof", "7-day Battery"],
    specifications: {
      "Display": "1.1 inch Color",
      "Battery": "7 days",
      "Water Rating": "5ATM",
      "Sensors": "Heart rate, SpO2"
    }
  },
  {
    id: 13,
    name: "Wireless Earbuds",
    price: 4999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600",
    description: "True wireless earbuds with noise cancellation",
    brand: "AudioMax",
    rating: 4.4,
    features: ["True Wireless", "ANC", "Touch Controls", "Quick Charge"],
    specifications: {
      "Battery Life": "6+24 hours",
      "Charging": "USB-C",
      "Water Rating": "IPX4",
      "Driver": "10mm Dynamic"
    }
  },
  {
    id: 14,
    name: "Power Bank",
    price: 2199,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600",
    description: "20000mAh power bank with fast charging",
    brand: "PowerMax",
    rating: 4.1,
    features: ["20000mAh", "Fast Charging", "Multiple Ports", "LED Display"],
    specifications: {
      "Capacity": "20000mAh",
      "Input": "USB-C 18W",
      "Output": "USB-A 22.5W",
      "Weight": "420g"
    }
  },
  {
    id: 15,
    name: "Webcam",
    price: 3999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1623949556303-b0d17d198863?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2ViY2FtfGVufDB8fDB8fHww",
    description: "4K webcam for streaming and video calls",
    brand: "CamPro",
    rating: 4.3,
    features: ["4K Resolution", "Auto Focus", "Built-in Mic", "USB Plug & Play"],
    specifications: {
      "Resolution": "4K 30fps",
      "Field of View": "90 degrees",
      "Connection": "USB 3.0",
      "Microphone": "Built-in Stereo"
    }
  },
  {
    id: 16,
    name: "Casual T-Shirt",
    price: 899,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600",
    description: "Comfortable cotton t-shirt for everyday wear",
    brand: "CasualWear",
    rating: 4.0,
    features: ["100% Cotton", "Comfortable Fit", "Pre-shrunk", "Machine Washable"],
    specifications: {
      "Material": "100% Cotton",
      "Fit": "Regular",
      "Sizes": "S, M, L, XL, XXL",
      "Care": "Machine wash"
    }
  },
  {
    id: 17,
    name: "Formal Shirt",
    price: 1899,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600",
    description: "Premium formal shirt for office and events",
    brand: "FormalMax",
    rating: 4.3,
    features: ["Wrinkle Free", "Slim Fit", "Cotton Blend", "Easy Care"],
    specifications: {
      "Material": "Cotton Blend",
      "Fit": "Slim",
      "Collar": "Spread",
      "Sizes": "S, M, L, XL"
    }
  },
  {
    id: 18,
    name: "Jeans",
    price: 2499,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600",
    description: "Classic blue jeans with comfortable stretch",
    brand: "DenimCo",
    rating: 4.4,
    features: ["Stretch Denim", "Classic Fit", "5-Pocket Design", "Fade Resistant"],
    specifications: {
      "Material": "98% Cotton, 2% Elastane",
      "Fit": "Regular",
      "Rise": "Mid Rise",
      "Sizes": "28-38 Waist"
    }
  },
  {
    id: 19,
    name: "Red Dress",
    price: 3499,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600",
    description: "Elegant dress perfect for special occasions",
    brand: "ElegantWear",
    rating: 4.5,
    features: ["Elegant Design", "Comfortable Fabric", "Versatile Style", "Easy Care"],
    specifications: {
      "Material": "Polyester Blend",
      "Length": "Knee Length",
      "Sleeve": "Short Sleeve",
      "Sizes": "XS, S, M, L, XL"
    }
  },
  {
    id: 20,
    name: "Hoodie",
    price: 2199,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
    description: "Cozy hoodie for casual comfort",
    brand: "ComfortWear",
    rating: 4.2,
    features: ["Soft Fleece", "Kangaroo Pocket", "Drawstring Hood", "Ribbed Cuffs"],
    specifications: {
      "Material": "Cotton Fleece",
      "Fit": "Regular",
      "Hood": "Adjustable",
      "Sizes": "S, M, L, XL, XXL"
    }
  },
  {
    id: 21,
    name: "Sunglasses",
    price: 1599,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600",
    description: "Stylish sunglasses with UV protection",
    brand: "SunStyle",
    rating: 4.1,
    features: ["UV Protection", "Polarized Lens", "Lightweight Frame", "Scratch Resistant"],
    specifications: {
      "Lens": "Polarized",
      "UV Protection": "100%",
      "Frame": "Acetate",
      "Weight": "25g"
    }
  },
  {
    id: 22,
    name: "Watch",
    price: 4999,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600",
    description: "Classic analog watch with leather strap",
    brand: "TimeClass",
    rating: 4.3,
    features: ["Analog Display", "Leather Strap", "Water Resistant", "Date Function"],
    specifications: {
      "Movement": "Quartz",
      "Case": "Stainless Steel",
      "Strap": "Genuine Leather",
      "Water Resistance": "30m"
    }
  },
  {
    id: 23,
    name: "Backpack",
    price: 2799,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    description: "Durable backpack for travel and daily use",
    brand: "TravelPro",
    rating: 4.4,
    features: ["Multiple Compartments", "Padded Straps", "Water Resistant", "Laptop Sleeve"],
    specifications: {
      "Capacity": "25L",
      "Material": "Nylon",
      "Laptop Compartment": "15.6 inch",
      "Dimensions": "45x30x15 cm"
    }
  },
  {
    id: 24,
    name: "Belt",
    price: 999,
    category: "fashion",
    image: "https://teakwoodleathers.com/cdn/shop/files/T_BT_NY01_BL_1080x.jpg?v=1750933336",
    description: "Genuine leather belt with classic buckle",
    brand: "LeatherCraft",
    rating: 4.0,
    features: ["Genuine Leather", "Classic Buckle", "Adjustable", "Durable"],
    specifications: {
      "Material": "100% Leather",
      "Width": "3.5cm",
      "Buckle": "Metal",
      "Sizes": "32-42 inches"
    }
  },
  {
    id: 25,
    name: "Gaming Chair",
    price: 12999,
    category: "electronics",
    image: "https://m.media-amazon.com/images/I/817VI3DpflL._AC_UF894,1000_QL80_.jpg",
    description: "Ergonomic gaming chair with lumbar support",
    brand: "GameSeat",
    rating: 4.6,
    features: ["Ergonomic Design", "Lumbar Support", "Adjustable Height", "360° Swivel"],
    specifications: {
      "Material": "PU Leather",
      "Weight Capacity": "120kg",
      "Height Adjustment": "10cm",
      "Armrests": "Adjustable"
    }
  },
  {
    id: 26,
    name: "Monitor",
    price: 15999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600",
    description: "24-inch Full HD monitor for work and gaming",
    brand: "ViewMax",
    rating: 4.4,
    features: ["24-inch Display", "Full HD", "IPS Panel", "75Hz Refresh"],
    specifications: {
      "Size": "24 inches",
      "Resolution": "1920x1080",
      "Panel": "IPS",
      "Refresh Rate": "75Hz"
    }
  },
  {
    id: 27,
    name: "Printer",
    price: 8999,
    category: "electronics",
    image: "https://m.media-amazon.com/images/I/71t+xXItkmL.jpg",
    description: "All-in-one wireless printer with scanner",
    brand: "PrintPro",
    rating: 4.2,
    features: ["Wireless", "Print/Scan/Copy", "Mobile Printing", "Auto Duplex"],
    specifications: {
      "Type": "Inkjet",
      "Print Speed": "15 ppm",
      "Connectivity": "WiFi, USB",
      "Paper Size": "A4"
    }
  },
  {
    id: 28,
    name: "Router",
    price: 3499,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=600",
    description: "High-speed WiFi 6 router for home networking",
    brand: "NetMax",
    rating: 4.3,
    features: ["WiFi 6", "Dual Band", "4 Antennas", "Gigabit Ports"],
    specifications: {
      "Standard": "WiFi 6 (802.11ax)",
      "Speed": "1200 Mbps",
      "Antennas": "4 External",
      "Ports": "4 Gigabit LAN"
    }
  },
  {
    id: 29,
    name: "Hard Drive",
    price: 4999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600",
    description: "1TB external hard drive for backup storage",
    brand: "StorageMax",
    rating: 4.1,
    features: ["1TB Capacity", "USB 3.0", "Portable", "Plug & Play"],
    specifications: {
      "Capacity": "1TB",
      "Interface": "USB 3.0",
      "Speed": "5400 RPM",
      "Compatibility": "Windows, Mac"
    }
  },
  {
    id: 30,
    name: "Scarf",
    price: 799,
    category: "fashion",
    image: "https://thebombaystore.com/cdn/shop/files/3_3544853c-ff4c-40f0-865a-9c717a1ba284.jpg?v=1763544741",
    description: "Soft silk scarf for elegant styling",
    brand: "SilkStyle",
    rating: 4.2,
    features: ["100% Silk", "Soft Texture", "Versatile Style", "Hand Washable"],
    specifications: {
      "Material": "100% Silk",
      "Size": "90x90 cm",
      "Pattern": "Floral",
      "Care": "Hand wash only"
    }
  },
  {
    id: 31,
    name: "Wallet",
    price: 1299,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600",
    description: "Genuine leather wallet with RFID protection",
    brand: "LeatherCraft",
    rating: 4.3,
    features: ["RFID Protection", "Multiple Card Slots", "Coin Pocket", "Genuine Leather"],
    specifications: {
      "Material": "Genuine Leather",
      "Card Slots": "8",
      "RFID": "Protected",
      "Dimensions": "11x9x2 cm"
    }
  },
  {
    id: 32,
    name: "Cap",
    price: 599,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600",
    description: "Adjustable baseball cap for casual wear",
    brand: "CapStyle",
    rating: 4.0,
    features: ["Adjustable Strap", "Cotton Fabric", "Curved Brim", "Breathable"],
    specifications: {
      "Material": "100% Cotton",
      "Size": "One Size Fits All",
      "Closure": "Adjustable Strap",
      "Brim": "Curved"
    }
  },
  {
    id: 33,
    name: "Socks",
    price: 299,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600",
    description: "Comfortable cotton socks pack of 3",
    brand: "ComfortFeet",
    rating: 3.9,
    features: ["Cotton Blend", "Cushioned Sole", "Moisture Wicking", "Pack of 3"],
    specifications: {
      "Material": "Cotton Blend",
      "Pack Size": "3 pairs",
      "Sizes": "S, M, L, XL",
      "Care": "Machine washable"
    }
  },
  {
    id: 34,
    name: "Sandals",
    price: 1999,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600",
    description: "Comfortable sandals for summer wear",
    brand: "SummerStep",
    rating: 4.1,
    features: ["Comfortable Sole", "Adjustable Straps", "Non-slip", "Lightweight"],
    specifications: {
      "Material": "Synthetic",
      "Sole": "EVA",
      "Closure": "Velcro",
      "Sizes": "6-11 UK"
    }
  },
  {
    id: 35,
    name: "Earrings",
    price: 899,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
    description: "Elegant silver earrings for special occasions",
    brand: "JewelCraft",
    rating: 4.4,
    features: ["Sterling Silver", "Hypoallergenic", "Elegant Design", "Gift Box"],
    specifications: {
      "Material": "Sterling Silver",
      "Type": "Stud",
      "Size": "8mm",
      "Packaging": "Gift Box"
    }
  },
  {
    id: 36,
    name: "Necklace",
    price: 1599,
    category: "fashion",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5Hwd1fj5XuycFlqALrCdLWbuft9ryigHvlg&s",
    description: "Beautiful pendant necklace with chain",
    brand: "JewelCraft",
    rating: 4.3,
    features: ["Pendant Design", "Adjustable Chain", "Tarnish Resistant", "Gift Ready"],
    specifications: {
      "Material": "Alloy",
      "Chain Length": "45cm",
      "Pendant Size": "2cm",
      "Finish": "Gold Plated"
    }
  },
  {
    id: 37,
    name: "The Jungle Book",
    price: 299,
    category: "books",
    image: "https://m.media-amazon.com/images/I/71-YH+USyAL.jpg",
    description: "Classic adventure story for children",
    brand: "KidsRead",
    rating: 4.8,
    reviews: [
      {name: "Meera K.", rating: 5, comment: "My kids love this book!"},
      {name: "Suresh P.", rating: 4, comment: "Great illustrations and story"}
    ],
    features: ["Colorful Illustrations", "Easy Reading", "Moral Stories", "Age 5-10"],
    specifications: {
      "Pages": "120",
      "Language": "English",
      "Age Group": "5-10 years",
      "Publisher": "KidsRead Publications"
    }
  },
  {
    id: 38,
    name: "ABC Learning Book",
    price: 199,
    category: "books",
    image: "https://shop.evergreenpublications.in/cdn/shop/files/1_decad041-608c-41bf-bc63-275c27897048.jpg?v=1732253203",
    description: "Interactive alphabet learning book for toddlers",
    brand: "EduKids",
    rating: 4.6,
    reviews: [
      {name: "Priya S.", rating: 5, comment: "Perfect for teaching alphabets!"},
      {name: "Rajesh M.", rating: 4, comment: "Good quality, kids enjoy it"}
    ],
    features: ["Interactive Pages", "Bright Colors", "Touch & Feel", "Age 2-5"],
    specifications: {
      "Pages": "24",
      "Language": "English",
      "Age Group": "2-5 years",
      "Type": "Board Book"
    }
  },
  {
    id: 39,
    name: "Fairy Tales Collection",
    price: 399,
    category: "books",
    image: "https://images.prismic.io/wonderbly/b5998e0d-dcbe-41ab-8815-b98198b74541_FFT_Carousel_01.jpg?auto=format%2Ccompress&dpr=&w=1920&h=&fit=&crop=&q=35&gif-q=90",
    description: "Collection of 10 classic fairy tales with beautiful illustrations",
    brand: "StoryTime",
    rating: 4.7,
    reviews: [
      {name: "Kavita R.", rating: 5, comment: "Beautiful stories, kids love bedtime reading"},
      {name: "Anil D.", rating: 4, comment: "Great collection of classic tales"}
    ],
    features: ["10 Stories", "Beautiful Art", "Bedtime Stories", "Age 4-8"],
    specifications: {
      "Pages": "200",
      "Language": "English",
      "Age Group": "4-8 years",
      "Stories": "10 Classic Tales"
    }
  }
]