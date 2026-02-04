import { BusinessInfo, MenuItem, Review, GalleryItem } from './types';

export const BUSINESS_INFO: BusinessInfo = {
  phone: "(907) 852-3300",
  address: "5122 Herman St",
  cityStateZip: "Barrow, AK 99723",
  hours: {
    weekdays: "11:30 AM - 12:00 AM",
    saturday: "11:30 AM - 11:30 PM",
    sunday: "Closed" 
  },
  facebookUrl: "http://www.facebook.com/NLRUtqiagvik"
};

export const MENU_ITEMS: MenuItem[] = [
  // Appetizers
  { id: 101, name: "Pot Stickers", description: "Pan-fried pork and vegetable dumplings served with soy dipping sauce.", category: "Appetizers", imageUrl: "https://picsum.photos/id/103/400/300" },
  { id: 102, name: "Egg Rolls", description: "Crispy rolls filled with cabbage, carrots, and pork.", category: "Appetizers" },
  { id: 103, name: "Fried Calamari", description: "Lightly battered squid rings served with marinara and lemon.", category: "Appetizers" },

  // Chinese
  { id: 201, name: "General Tso's Chicken", description: "Crispy chicken chunks tossed in a sweet and spicy signature sauce.", category: "Chinese", popular: true, imageUrl: "https://picsum.photos/id/1084/400/300" },
  { id: 202, name: "Mongolian Beef", description: "Sliced beef steak stir-fried with scallions and onions in a savory brown sauce.", category: "Chinese" },
  { id: 203, name: "Pork Fried Rice", description: "Classic stir-fried rice with roast pork, peas, carrots, and egg.", category: "Chinese", popular: true },
  { id: 204, name: "Sweet & Sour Pork", description: "Battered pork with pineapple, bell peppers, and onions in tangy sauce.", category: "Chinese" },

  // Korean
  { id: 301, name: "Kalbi (Short Ribs)", description: "Marinated beef short ribs grilled to perfection with sweet soy glaze.", category: "Korean", popular: true, imageUrl: "https://picsum.photos/id/292/400/300" },
  { id: 302, name: "Bulgogi", description: "Thinly sliced marinated beef grilled with vegetables.", category: "Korean" },
  { id: 303, name: "Kimchi Jjigae", description: "Spicy stew made with kimchi, pork belly, and tofu.", category: "Korean" },

  // American
  { id: 401, name: "French Dip Sandwich", description: "Roast beef on a baguette, served with au jus for dipping.", category: "American", popular: true, imageUrl: "https://picsum.photos/id/225/400/300" },
  { id: 402, name: "Buffalo Wings", description: "Classic chicken wings tossed in spicy buffalo sauce.", category: "American" },
  { id: 403, name: "Bacon Cheeseburger", description: "Juicy patty topped with crispy bacon, cheddar, lettuce, and tomato.", category: "American" },

  // Pizza
  { id: 501, name: "Northern Lights Special", description: "Pepperoni, sausage, green peppers, onions, and mushrooms.", category: "Pizza", popular: true, imageUrl: "https://picsum.photos/id/312/400/300" },
  { id: 502, name: "Meat Lovers", description: "Loaded with pepperoni, sausage, ham, and bacon.", category: "Pizza" },
  { id: 503, name: "Vegetarian", description: "Mushrooms, onions, peppers, olives, and fresh tomatoes.", category: "Pizza" },

  // Sides
  { id: 601, name: "French Fries", description: "Crispy golden fries.", category: "Sides" },
  { id: 602, name: "Kimchi", description: "Traditional spicy fermented cabbage.", category: "Sides" },
  { id: 603, name: "Onion Rings", description: "Beer-battered onion rings.", category: "Sides" },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 1, url: "https://picsum.photos/id/429/600/600", caption: "Delicious berry pie dessert", date: "2023-10-15", likes: 45, category: "Dessert" },
  { id: 2, url: "https://picsum.photos/id/493/600/600", caption: "Family dinner night with Pizza", date: "2023-11-02", likes: 89, category: "Pizza" },
  { id: 3, url: "https://picsum.photos/id/431/600/600", caption: "Hot coffee on a cold Barrow day", date: "2023-12-10", likes: 120, category: "Drinks" },
  { id: 4, url: "https://picsum.photos/id/292/600/600", caption: "Korean BBQ feast", date: "2024-01-05", likes: 210, category: "Korean" },
  { id: 5, url: "https://picsum.photos/id/1062/600/600", caption: "Warm atmosphere inside", date: "2023-09-20", likes: 55, category: "Interior" },
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    author: "Rleeds3",
    location: "New York City, New York",
    date: "07/30/2019",
    title: "Film trip",
    content: "I was pleased with the friendly service and the food. My dinner was quite good and the portions were decent size. I would go back again for sure . Some in my party were surprised by the cost - but it was consistent with my expectations.",
    rating: 4,
    source: "TripAdvisor"
  },
  {
    id: 2,
    author: "AshleyEBee",
    location: "Austin, Texas",
    date: "06/25/2019",
    title: "Stick to the basics",
    content: "We were perfectly satisfied with our meal here. We settled on Buffalo Wings, Fries, and a French Dip. It was expensive, but decent. Service was friendly and food was satisfying. Restaurant was clean. With the limited options in town, you really can't top that!",
    rating: 4,
    source: "TripAdvisor",
    imageUrl: "https://picsum.photos/id/42/400/300"
  },
  {
    id: 3,
    author: "VladqUK",
    location: "London, United Kingdom",
    date: "09/04/2017",
    title: "Friendly family restaurant",
    content: "Friendly atmosphere, simple but nice food, good portion size. The restaurants seems quite busy with deliveries to the locals, but that didn't delay my pizza. Recommended.",
    rating: 5,
    source: "TripAdvisor"
  },
  {
    id: 4,
    author: "Mark M",
    location: "White City, Oregon",
    date: "05/08/2017",
    title: "Large Menu with Large Servings",
    content: "I've eaten at the Northern Lights Restaurant many times over the years. I most recently had lunch there in mid April, 2017. I've never had an unpleasant or otherwise undesirable meal at this establishment. The Chinese/Asian food and American food have always been very good.",
    rating: 5,
    source: "TripAdvisor"
  },
   {
    id: 5,
    author: "manuluk907",
    location: "Local Guide",
    date: "06/17/2019",
    title: "Good food, varying prices",
    content: "The food is good, I will start with that. However, prices and portions can vary. Recommended to check prices before ordering.",
    rating: 3,
    source: "TripAdvisor"
  }
];