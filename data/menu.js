/**
 * PINCH BAKERY CAFE — MENU DATA
 *
 * This is the single source of truth for all menu items.
 * Update prices, descriptions, and items here — changes appear
 * on the website and the in-store menu board automatically.
 *
 * Structure: { categories: [ { id, name, items: [ { name, description, price, badge? } ] } ] }
 *
 * badge options: "signature" | "vegetarian" | "new"
 */

export const menu = {
  categories: [
    {
      id: "sandwiches",
      name: "Sandwiches",
      description: "All sandwiches are served on a toasted ciabatta roll with a cream cheese base, made to order.",
      items: [
        {
          name: "Classic Ham & Cheese",
          description: "Cream cheese, sliced turkey ham, cheddar.",
          price: 10,
        },
        {
          name: "Egg & Turkey Bacon",
          description: "Cream cheese, fried egg, turkey bacon, red onion, sriracha mayo.",
          price: 11,
        },
        {
          name: "The Memphis",
          description: "Cream cheese, smoked turkey, cheddar, pickles, hot honey, coleslaw. A Southern twist on a Scandinavian ciabatta.",
          price: 13,
          badge: "signature",
        },
        {
          name: "Salmon & Avocado",
          description: "Cream cheese, smoked salmon, avocado, red onion, lime aioli, capers.",
          price: 13,
        },
        {
          name: "BLT",
          description: "Cream cheese, turkey bacon, romaine lettuce, tomato.",
          price: 11,
        },
        {
          name: "Sticky Chicken BBQ",
          description: "Cream cheese, grilled chicken, cheddar, BBQ sauce, red onion, tortilla chips for crunch.",
          price: 12,
        },
        {
          name: "Spicy Beef",
          description: "Cream cheese, shaved beef, cheddar, mozzarella, pickles, Frank's Red Hot, lime aioli.",
          price: 13,
        },
        {
          name: "Hot Tuna Melt",
          description: "Cream cheese, housemade tuna mix, Frank's Red Hot, red onion, tomato.",
          price: 11,
        },
        {
          name: "Garden",
          description: "Cream cheese, mozzarella, sun-dried tomatoes, olives, pesto, red onion.",
          price: 10,
          badge: "vegetarian",
        },
        {
          name: "Honey Goat",
          description: "Cream cheese, chèvre, walnuts, honey, tomato, mixed greens.",
          price: 10,
          badge: "vegetarian",
        },
      ],
    },
    {
      id: "bowls",
      name: "Bowls",
      description: "Fresh, filling, and built to order.",
      items: [
        {
          name: "Grilled Chicken Grain Bowl",
          description: "Farro or quinoa, grilled chicken, roasted veg, mixed greens, tahini drizzle.",
          price: 13,
        },
        {
          name: "Acai Bowl",
          description: "Acai base, banana, granola, honey, fresh berries.",
          price: 12,
        },
        {
          name: "Tuna Salad Bowl",
          description: "Mixed greens, housemade tuna, cucumber, tomato, red onion, lemon vinaigrette.",
          price: 12,
        },
        {
          name: "Build Your Own Bowl",
          description: "Choose your base (farro, quinoa, or greens), protein, 3 toppings, and sauce.",
          price: 12,
          priceNote: "$12–$15",
        },
      ],
    },
    {
      id: "salads",
      name: "Salads",
      description: "House-made dressings, fresh every morning.",
      items: [
        {
          name: "Caesar",
          description: "Romaine, parmesan, croutons, classic Caesar dressing.",
          price: 11,
        },
        {
          name: "Halloumi & Roasted Veg",
          description: "Grilled halloumi, seasonal roasted vegetables, mixed greens, lemon herb dressing.",
          price: 12,
          badge: "vegetarian",
        },
        {
          name: "Tuna Niçoise",
          description: "Mixed greens, tuna, green beans, tomato, egg, olives, Dijon vinaigrette.",
          price: 12,
        },
      ],
    },
    {
      id: "drinks",
      name: "Drinks",
      description: "Quality espresso, fresh juices, and seasonal smoothies.",
      items: [
        {
          name: "Espresso / Americano",
          description: "Single or double shot.",
          price: 4,
        },
        {
          name: "Latte / Cappuccino",
          description: "Whole milk as standard. Oat milk available.",
          price: 5,
          priceNote: "+$0.75 for oat milk",
        },
        {
          name: "Cold Brew",
          description: "Slow-steeped 18 hours. Served over ice.",
          price: 5.5,
        },
        {
          name: "Fresh Squeezed OJ",
          description: "Made to order.",
          price: 5,
        },
        {
          name: "Green Juice",
          description: "Apple, cucumber, ginger, lemon.",
          price: 6,
        },
        {
          name: "Smoothie",
          description: "Three rotating seasonal flavours. Ask at the counter.",
          price: 6.5,
        },
        {
          name: "Tea",
          description: "Hot or iced. English Breakfast, Green, or Chamomile.",
          price: 4,
        },
      ],
    },
  ],
};

// Hours — used by HoursWidget and schema markup
export const hours = {
  monday:    { open: "8:00 AM", close: "4:00 PM" },
  tuesday:   { open: "8:00 AM", close: "4:00 PM" },
  wednesday: { open: "8:00 AM", close: "4:00 PM" },
  thursday:  { open: "8:00 AM", close: "4:00 PM" },
  friday:    { open: "8:00 AM", close: "4:00 PM" },
  saturday:  { open: "8:00 AM", close: "4:00 PM" },
  sunday:    { open: "8:00 AM", close: "4:00 PM" },
};

// Location — used by MapEmbed, Footer, and schema markup
export const location = {
  name: "Pinch Bakery Cafe",
  address: "258 Bethel Ave",
  city: "Memphis",
  state: "TN",
  zip: "38107",
  fullAddress: "258 Bethel Ave, Memphis TN 38107",
  phone: null, // add when available
  email: null, // add when available
  instagram: null, // add handle when live
  doordash: "#", // replace with real URL when listed
  ubereats: "#", // replace with real URL when listed
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3262.3!2d-90.0478!3d35.1595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s258+Bethel+Ave%2C+Memphis%2C+TN+38107!5e0!3m2!1sen!2sus!4v1000000000000",
};
