/* ==========================================================================
   BUN IN A MILLION — REAL MENU & REAL PRICES (SOUTH CIVIL LINES, JABALPUR)
   Address: 303, Mall Rd, South Civil Lines, Jabalpur, Madhya Pradesh 482001
   Supports real .jpg/.png photos in /assets/images/ with automatic .svg fallback
   ========================================================================== */

const BUN_DATA = {
  business: {
    name: "Bun in a Million",
    tagline: "Big Buns. Thick Shakes. Zero Boring Bites.",
    address: "303, Mall Rd, South Civil Lines, Jabalpur, Madhya Pradesh 482001",
    phone: "+91 99674 12613",
    phoneRaw: "919967412613",
    hours: "Mon – Sun: 11:30 AM – 11:30 PM",
    instagram: "https://www.instagram.com/bun.in.a.million/?hl=en",
    instagramHandle: "@bun.in.a.million",
    mapsUrl: "https://maps.app.goo.gl/CeYvcRKA2i21X98h9",
    rating: "4.3 ★ (2,600+ Ratings)"
  },

  heroSlides: [
    {
      id: "hero-1",
      badge: "4.6 ★ Rated Hit",
      title: "Butter Chicken Burger",
      price: "₹189",
      desc: "Indulge in a delectable burger packed with rich, flavorful butter chicken for a truly satisfying dining experience.",
      slug: "butter-chicken-burger"
    },
    {
      id: "hero-2",
      badge: "4.4 ★ Bestseller (540+ Reviews)",
      title: "Classic Fried Chicken Burger",
      price: "₹179",
      desc: "Indulge in a timeless favorite — a crispy and succulent chicken patty sandwiched in a soft toasted bun.",
      slug: "classic-fried-chicken-burger"
    },
    {
      id: "hero-3",
      badge: "4.4 ★ Veg Crowd Favorite",
      title: "Spicy Paneer Burger",
      price: "₹169",
      desc: "A flavorful and satisfying veggie burger with a generous helping of delectably spiced paneer, cheese, and tangy sauce.",
      slug: "spicy-paneer-burger"
    }
  ],

  menuItems: [
    {
      id: "classic-fried-chicken-burger",
      name: "Classic Fried Chicken Burger",
      category: "burgers",
      diet: "nonveg",
      price: 179,
      prepTime: "14 min",
      popular: true,
      tags: ["4.4 ★ Bestseller", "Crispy Chicken"],
      desc: "Indulge in a timeless favorite - a crispy and succulent chicken patty sandwiched in a soft bun, creating a mouthwatering Classic Fried Chicken Burger.",
      slug: "classic-fried-chicken-burger"
    },
    {
      id: "butter-chicken-burger",
      name: "Butter Chicken Burger",
      category: "burgers",
      diet: "nonveg",
      price: 189,
      prepTime: "15 min",
      popular: true,
      tags: ["4.6 ★ Rated", "Signature"],
      desc: "Indulge in a delectable burger packed with rich, flavorful butter chicken for a truly satisfying dining experience.",
      slug: "butter-chicken-burger"
    },
    {
      id: "spicy-paneer-burger",
      name: "Spicy Paneer Burger",
      category: "burgers",
      diet: "veg",
      price: 169,
      prepTime: "12 min",
      popular: true,
      tags: ["4.4 ★ Veg Hit", "Spiced Paneer"],
      desc: "A flavorful and satisfying veggie burger with a generous helping of delectably spiced paneer.",
      slug: "spicy-paneer-burger"
    },
    {
      id: "veg-mexican-bean-burger",
      name: "Veg Mexican Bean Patty Burger",
      category: "burgers",
      diet: "veg",
      price: 179,
      prepTime: "12 min",
      popular: true,
      tags: ["4.5 ★ Rated", "Bean & Corn"],
      desc: "A mouthwatering burger featuring a flavorful bean patty bursting with authentic Mexican goodness.",
      slug: "veg-mexican-bean-burger"
    },
    {
      id: "classic-veggie-burger",
      name: "Classic Veggie Patty Burger",
      category: "burgers",
      diet: "veg",
      price: 159,
      prepTime: "12 min",
      popular: false,
      tags: ["4.3 ★ Classic", "Fresh Veggies"],
      desc: "A mouthwatering and flavorful burger filled with a delicious and wholesome veggie patty.",
      slug: "classic-veggie-burger"
    },
    {
      id: "mac-n-cheese-burger",
      name: "Mac N Cheese Burger",
      category: "burgers",
      diet: "veg",
      price: 189,
      prepTime: "14 min",
      popular: true,
      tags: ["Creamy Mac", "Cheesy"],
      desc: "A savory fusion of creamy mac and cheese, blended with a juicy patty, creating a taste sensation that will leave you craving more.",
      slug: "mac-n-cheese-burger"
    },
    {
      id: "double-cheese-veg-burger",
      name: "Double Cheese Veg Burger",
      category: "burgers",
      diet: "veg",
      price: 189,
      prepTime: "13 min",
      popular: false,
      tags: ["Extra Cheese", "Veg"],
      desc: "Indulge in this mouthwatering, cheesy delight packed with flavors and layers of pure veggie goodness.",
      slug: "double-cheese-veg-burger"
    },
    {
      id: "barbeque-chicken-burger",
      name: "Barbeque Chicken Burger",
      category: "burgers",
      diet: "nonveg",
      price: 189,
      prepTime: "14 min",
      popular: false,
      tags: ["5.0 ★ Rated", "BBQ Glaze"],
      desc: "Juicy grilled chicken paired with flavorful barbeque sauce, served on a soft bun - a mouthwatering burger that will surely satisfy your cravings.",
      slug: "barbeque-chicken-burger"
    },
    {
      id: "grilled-chicken-burger",
      name: "Grilled Chicken Burger",
      category: "burgers",
      diet: "nonveg",
      price: 189,
      prepTime: "14 min",
      popular: false,
      tags: ["Tender Grilled", "High Protein"],
      desc: "A mouthwatering burger featuring tender grilled chicken, perfect for satisfying your burger cravings.",
      slug: "grilled-chicken-burger"
    },
    {
      id: "chicken-fajita-burger",
      name: "Chicken Fajita Burger",
      category: "burgers",
      diet: "nonveg",
      price: 179,
      prepTime: "14 min",
      popular: false,
      tags: ["4.9 ★ Rated", "Spiced Chicken"],
      desc: "Juicy chicken infused with delectable spices, served on a bun with a burst of vibrant flavors.",
      slug: "chicken-fajita-burger"
    },
    {
      id: "wild-mushroom-onion-burger",
      name: "Wild Mushroom & Onion Burger",
      category: "burgers",
      diet: "veg",
      price: 179,
      prepTime: "13 min",
      popular: false,
      tags: ["Savory", "Veg"],
      desc: "A mouthwatering veggie delight bursting with earthy flavors and savory goodness.",
      slug: "wild-mushroom-onion-burger"
    },
    {
      id: "spinach-corn-burger",
      name: "Spinach and Corn Burger",
      category: "burgers",
      diet: "veg",
      price: 179,
      prepTime: "13 min",
      popular: false,
      tags: ["Spinach & Corn", "Veg"],
      desc: "A delectable veggie burger bursting with the vibrant flavors of spinach and sweet corn.",
      slug: "spinach-corn-burger"
    },
    {
      id: "desi-cousin-burger",
      name: "Desi Cousin Burger",
      category: "burgers",
      diet: "veg",
      price: 159,
      prepTime: "12 min",
      popular: false,
      tags: ["5.0 ★ Rated", "Desi Twist"],
      desc: "A delectable veggie burger with a twist of traditional flavors, sure to tantalize your taste buds.",
      slug: "desi-cousin-burger"
    },
    {
      id: "crispy-chicken-wrap",
      name: "Crispy Chicken Wrap",
      category: "wraps",
      diet: "nonveg",
      price: 160,
      prepTime: "11 min",
      popular: true,
      tags: ["Popular", "Crunchy Tenders"],
      desc: "Crunchy chicken bites and spiced chicken fingers served with signature sauces wrapped in a warm toasted tortilla.",
      slug: "crispy-chicken-wrap"
    },
    {
      id: "classic-salted-fries",
      name: "Classic Salted Fries",
      category: "appetizers",
      diet: "veg",
      price: 120,
      prepTime: "8 min",
      popular: false,
      tags: ["Crispy", "Classic Side"],
      desc: "The ultimate ruler of the potato kingdom — golden, crisp fries seasoned to perfection.",
      slug: "classic-salted-fries"
    },
    {
      id: "double-cheese-fries",
      name: "Double Cheese Fries",
      category: "appetizers",
      diet: "veg",
      price: 160,
      prepTime: "9 min",
      popular: true,
      tags: ["Extra Cheesy", "Squad Favorite"],
      desc: "Let's just say, it's a tub of seasoned melted cheese that your crispy fries dive right into.",
      slug: "double-cheese-fries"
    },
    {
      id: "peri-peri-chicken-wings",
      name: "Peri Peri Chicken Wings",
      category: "appetizers",
      diet: "nonveg",
      price: 169,
      prepTime: "13 min",
      popular: true,
      tags: ["4.6 ★ Rated", "Fiery Zest"],
      desc: "Succulent and flavorful chicken wings bursting with fiery zest and an unforgettable tang.",
      slug: "peri-peri-chicken-wings"
    },
    {
      id: "lemon-garlic-chicken-wings",
      name: "Lemon Garlic Chicken Wings",
      category: "appetizers",
      diet: "nonveg",
      price: 179,
      prepTime: "13 min",
      popular: false,
      tags: ["Tangy Lemon", "Garlic"],
      desc: "Deliciously tender chicken wings bursting with tangy lemon and aromatic garlic flavors.",
      slug: "lemon-garlic-chicken-wings"
    },
    {
      id: "chicken-popcorn",
      name: "Chicken Popcorn",
      category: "appetizers",
      diet: "nonveg",
      price: 169,
      prepTime: "11 min",
      popular: true,
      tags: ["4.2 ★ Bestseller", "Bite-Sized"],
      desc: "Delight in bite-sized pieces of tender chicken, perfectly seasoned and crispy, providing a delectable start to any meal.",
      slug: "chicken-popcorn"
    },
    {
      id: "chicken-nuggets",
      name: "Chicken Nuggets",
      category: "appetizers",
      diet: "nonveg",
      price: 129,
      prepTime: "10 min",
      popular: false,
      tags: ["4.5 ★ Rated", "Crispy Bites"],
      desc: "Delicious and crispy bite-sized chicken delights, perfect for any appetizer cravings.",
      slug: "chicken-nuggets"
    },
    {
      id: "cheesy-chicken-pocket",
      name: "Cheesy Chicken Pocket",
      category: "appetizers",
      diet: "nonveg",
      price: 165,
      prepTime: "11 min",
      popular: false,
      tags: ["4.3 ★ Rated", "Melted Cheese"],
      desc: "Melted cheese envelops tender chicken in a delectable crispy appetizer pocket.",
      slug: "cheesy-chicken-pocket"
    },
    {
      id: "cheese-corn-balls",
      name: "Cheese Corn Balls",
      category: "appetizers",
      diet: "veg",
      price: 185,
      prepTime: "10 min",
      popular: false,
      tags: ["Golden & Gooey", "Veg"],
      desc: "Crispy and golden on the outside, these cheesy corn balls are a perfect vegetarian appetizer.",
      slug: "cheese-corn-balls"
    },
    {
      id: "mozzarella-sticks",
      name: "Mozzarella Sticks",
      category: "appetizers",
      diet: "veg",
      price: 179,
      prepTime: "10 min",
      popular: false,
      tags: ["4.2 ★ Rated", "Cheese Pull"],
      desc: "Crispy and gooey sticks of melty mozzarella, perfect for a tantalizing start to your meal.",
      slug: "mozzarella-sticks"
    },
    {
      id: "not-just-nachos",
      name: "Not Just Nachos",
      category: "appetizers",
      diet: "veg",
      price: 179,
      prepTime: "9 min",
      popular: false,
      tags: ["Loaded Toppings", "Shareable"],
      desc: "A delectable and flavorful appetizer that goes beyond traditional nachos, bursting with irresistible veggie goodness.",
      slug: "not-just-nachos"
    },
    {
      id: "potato-tornado",
      name: "Potato Tornado",
      category: "appetizers",
      diet: "veg",
      price: 165,
      prepTime: "10 min",
      popular: false,
      tags: ["4.2 ★ Rated", "90+ Reviews"],
      desc: "A mouthwatering appetizer that combines crispy, golden-brown potatoes in a tantalizing spiral twist.",
      slug: "potato-tornado"
    },
    {
      id: "double-trouble-fried-combo",
      name: "Double Trouble Fried Combo",
      category: "combos",
      diet: "nonveg",
      price: 499,
      prepTime: "16 min",
      popular: true,
      tags: ["4.9 ★ Meal For Two", "Best Value"],
      desc: "2 Classic Fried Chicken Burgers + Chicken Popcorn + 2 Pepsi (250 ml).",
      slug: "double-trouble-fried-combo"
    },
    {
      id: "fried-chicken-combo",
      name: "Fried Chicken Combo",
      category: "combos",
      diet: "nonveg",
      price: 479,
      prepTime: "16 min",
      popular: false,
      tags: ["Meal For Two", "Complete Feast"],
      desc: "Classic Fried Chicken Burger + Crispy Fried Chicken + Fries + Pepsi (250 ml).",
      slug: "fried-chicken-combo"
    }
  ],

  galleryItems: [
    {
      id: "gal-1",
      category: "burgers",
      title: "Butter Chicken Burger — ₹189",
      caption: "Rich, flavorful butter chicken packed inside a soft toasted bun at 303 Mall Rd.",
      slug: "butter-chicken-burger"
    },
    {
      id: "gal-2",
      category: "ambience",
      title: "Bun in a Million — South Civil Lines",
      caption: "303, Mall Rd, South Civil Lines, Jabalpur • Rated 4.3 ★ across 2,600+ local reviews.",
      slug: "cafe-outlet-jabalpur"
    },
    {
      id: "gal-3",
      category: "burgers",
      title: "Classic Fried Chicken Burger — ₹179",
      caption: "Crispy and succulent chicken patty sandwiched in a soft bun (4.4 ★ across 540+ reviews).",
      slug: "classic-fried-chicken-burger"
    },
    {
      id: "gal-4",
      category: "appetizers",
      title: "Double Cheese Fries — ₹160",
      caption: "A tub of seasoned melted cheese that your crispy fries dive right into.",
      slug: "double-cheese-fries"
    },
    {
      id: "gal-5",
      category: "burgers",
      title: "Spicy Paneer Burger — ₹169",
      caption: "Generous helping of delectably spiced paneer, cheese, lettuce, and tangy sauce.",
      slug: "spicy-paneer-burger"
    },
    {
      id: "gal-6",
      category: "ambience",
      title: "Double Trouble Fried Combo — ₹499",
      caption: "2 Classic Fried Chicken Burgers + Chicken Popcorn + 2 Pepsi (250 ml).",
      slug: "double-trouble-fried-combo"
    },
    {
      id: "gal-7",
      category: "burgers",
      title: "Crispy Chicken Wrap — ₹160",
      caption: "Crunchy chicken bites and spiced chicken fingers rolled in a warm tortilla.",
      slug: "crispy-chicken-wrap"
    },
    {
      id: "gal-8",
      category: "appetizers",
      title: "Peri Peri Chicken Wings — ₹169",
      caption: "Succulent and flavorful chicken wings bursting with fiery zest (4.6 ★ rated).",
      slug: "peri-peri-chicken-wings"
    }
  ]
};
