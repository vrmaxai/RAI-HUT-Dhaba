import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

/* =====================================================================
   SETTINGS (Cost Optimized, Fast & Hard-Locked Model)
   ===================================================================== */
const MODEL = 'gemini-3.5-flash-lite'; // Hard-locked: sabse fast aur sasta model
const MAX_ROUNDS = 2;                   // 1 single call; fail hone par sirf 1 retry round
const CALL_TIMEOUT_MS = 12000;          // 12 second timeout
const MAX_OUTPUT_TOKENS = 560;          // 1 to 8 lines ke liye proper token cap
const HISTORY_SIZE = 120;               // Server memory: pichhle 120 reviews track honge
const RECENT_WINDOW = 25;               // Lagatar 25-50 reviews me pattern repeat nahi hoga

/* =====================================================================
   BUSINESS PACK  (Client: RAI HUT Dhaba, Gurdaspur, Punjab)
   Verified Address: Gurdaspur - Shri Hargobindpur - Tanda Rd,
                     Kootan, Kunt, Punjab 143527
   Verified Phone: +91 96980 00063 | Rating: 4.5★ (298 Reviews)
   Price Range: ₹200–400 per person | Open · Closes 11 PM
   Features: Family Hall, All You Can Eat, Outdoor Seating, Dine-in & Takeaway
   100% COMPLETE MENU COVERAGE (ALL 8 UPLOADED MENU PAGES):
   1. Soya Chaap:
      Malai Chaap, Tandoori Chaap, Achari Chaap, Pudina Chaap, Masala Chaap
   2. Tandoor Ke Angaro Se Non-Veg & Fish:
      Tandoori Chicken, Irani Chicken, Malai Chicken, Irani/Achari/Malai/Pudina/
      Onion/Haryali/Gulabi/Garlic Chicken Tikka, Chicken Tikka, Chicken Seekh Kabab,
      Reshmi Kabab, Chicken Kastoori Kabab, Afgani Chicken Stuffed,
      Fish Pakora, Fish Tikka, Fish Irani/Achari/Malai Tikka, Fish Fry,
      Fish Fingers (8 Pcs), Fish Chilly, Fish Garlic, Fish + Chips (8 Pcs), Fish Afgani
   3. Indian Non-Veg & Mutton:
      Butter Chicken, Karahi Chicken, Chicken Do Piaza, Chicken Curry,
      Rara Chicken, Cream Chicken, Lemon Chicken, Palak Chicken (Bone & Boneless),
      Chicken Kali Mirch Masala, Chicken Taka Tak, Chicken Malai Korma,
      Hyderabadi Chicken Boneless, Chicken Tikka Butter Masala, Keema Chicken Curry,
      Chicken Masala (Spl. Desi Ghee), Chicken Patiala Special,
      Special Karahi Chicken (Spl. Desi Ghee), Fish Curry, Fish Tomato,
      Fish Tikka Butter Masala, Mutton Curry, Mutton Rogan Josh, Palak Mutton,
      Mutton Do Piaza, Mutton Achari, Mutton Masala, Keema Mutton Curry,
      Egg Bhurji, Masala Omelet
   4. Tandoor Ke Angaro Se Veg:
      Paneer Tikka, Paneer Achari/Irani/Malai/Pudina Tikka, Paneer Tikka Tiranga,
      Mushroom Tikka, Mushroom Achari/Pudina/Stuffed/Irani Tikka, Veg Seekh Kabab
   5. Indian Veg & Dal:
      Dal Fry, Dal Handi, Dal Makhani, Yellow Dal Tadka, Paneer Bhurji, Paneer Tomato,
      Paneer Pasanda, Mutter Paneer, Palak Paneer, Shahi Paneer, Karahi Paneer,
      Paneer Taka Tak, Paneer Butter Masala, Paneer Tikka Lababdar, Paneer Dilruba,
      Paneer Malai Methi, Mushroom Mutter, Mushroom Do Piaza, Mushroom Butter Masala,
      Karahi Mushroom, Malai Kofta, Palak Kofta, Palak Corn, Palak Chana,
      Mix Veg, Karahi Veg, Veg Butter Masala, Channa Masala, Channa Paneer
   6. Chinese Veg & Chinese Non-Veg:
      Veg Manchurian, Veg Spring Rolls (10 Pcs), Cheese Corn Roll, Veg Crispy,
      Veg & Cheese Cocktail Kabab, Veg & Cheese Veg Chopsuey, Cheese Finger,
      Golden Fried Baby Corn, Cheese Manchurian, Garlic Cheese, Cheese Chilly,
      Mushroom Chilly, Mushroom Duplex, Chicken Corn Roll, American Chopsuey,
      Chicken Lolly Pop, Chicken Manchurian, Chicken Fry, Chilly Chicken (Bone/Boneless),
      Chicken Pakora Boneless, Golden Fry Chicken, Lemon Chicken,
      Garlic Chicken Boneless, Chicken Singapori Boneless
   7. Veg/Non-Veg Noodles & Soups:
      Veg Noodles, Veg Hakka/Chilly Garlic/Cheese/Mushroom Noodles, Rai Hut Special Noodles,
      Egg Noodles, Chicken Noodles, Chicken Singapori/Hakka/Garlic Noodles,
      Rai Hut Special Chicken Noodles, Tomato Soup, Veg Sweet Corn/Hot & Sour/Manchow/
      Cream Soup, Chicken Sweet Corn/Manchow/Hot & Sour/Plain/Cream Soup, Rai Hut Special Soup
   8. Veg & Non-Veg Pizzas (Regular & Family):
      Onion Tomato, Onion Capsicum, Cheese Tomato, Mix Veg, Cheese Tomato Capsicum,
      Chilly Paneer, Plain Cheese, Special Paneer, Cheese Corn, Onion Mushroom Capsicum,
      Veggie Delight, Five Topping, Special Mushroom, Rai Hut Special Pizza,
      Chicken Capsicum Cheese, Chicken Corn Cheese, Onion Chicken, Chilly Chicken,
      Chicken Pizza, Chicken Salami Cheese, Chicken Sausage Cheese, Chicken Delight,
      Chicken Sausage Corn Pizza
   9. Quick Bites, Pasta & Grilled Sandwiches:
      French Fries, Masala Fries, Red Pasta, White Pasta (Veg/Non-Veg),
      Veg/Plain Cheese/Cheese/Mushroom/Chilly Paneer/Veg Jambo/Rai Hut Special Grilled S/W,
      Egg/Chicken/Sausage/Salami/Chicken Jambo/Rai Hut Special Non-Veg Grilled S/W
   10. Saath Main (Breads, Raita, Salad & Sides):
       Plain/Butter Roti, Makki Ki Roti, Missi Roti, Plain/Butter/Garlic/Garlic Pudina Naan,
       Lachha Parantha, Paneer Parantha, Onion/Onion Garlic Kulcha, Mix Parantha with Curd,
       Cheese Naan with Gravy, Keema Naan with Gravy (Non-Veg),
       Mix/Boondi/Pineapple/Mix Fruit Raita, Green/Kachumber/Cream/Russian/Punjabi Salad,
       Sirka Onion, Masala/Dry/Fry Papad, Peanuts Masala
   11. Basmati Ka Khazana (Rice & Biryani):
       Plain Rice, Zeera Rice, Veg/Cheese/Mushroom/Chicken Fried Rice,
       Veg Biryani (with Gravy), Chicken Biryani (with Gravy), Mutton Biryani (with Gravy)
   12. Cold Drinks, Shakes & Ice Cream:
       Cold Drinks, Khara Soda, Fresh Lemon Soda, Red Bull, Hot Coffee, Tea,
       Vanilla/Strawberry/Chocolate/Mango Shake, Cold Coffee,
       Ice Cream (Vanilla, Strawberry, Butter Scotch, Chocolate, Kulfi, Kaju Kishmish,
       Mix Fruit) & Garam Gulab Jamun (2 Pcs)
   ===================================================================== */
const OWNER_NAME = process.env.OWNER_NAME || 'RAI HUT Dhaba team';
const SHOP_WORD = 'Punjabi dhaba and family restaurant';
const PRODUCT_WORD = 'Soya Chaap, Tandoori Chicken, Fish Tikka & Fry, Butter Chicken, Mutton Rogan Josh, Paneer Tikka, Dal Makhani, Chinese starters, Noodles, Soups, Pizzas, Grilled Sandwiches, Pasta, Biryani, Keema/Cheese Naan, Kulcha, Shakes or Garam Gulab Jamun';

// Complete Menu Category groups (MODEL_SERIES):
const MODEL_SERIES = [
  { n: 'tandoori chicken|chicken tikka|seekh kabab|reshmi|kastoori|afgani|fish pakora|fish tikka|fish fry|fish fingers', w: 10, variants: [['Tandoori Chicken & Reshmi/Seekh Kabab', 5], ['Fish Tikka, Fish Fry & Fish Fingers', 5]] },
  { n: 'butter chicken|karahi chicken|rara chicken|patiala|desi ghee|mutton rogan josh|keema mutton|fish curry',          w: 10, variants: [['Butter Chicken & Desi Ghee Karahi Chicken', 5], ['Mutton Rogan Josh & Keema Mutton Curry', 5]] },
  { n: 'soya chaap|malai chaap|tandoori chaap|achari chaap|pudina chaap|masala chaap',                                    w: 9,  variants: [['Malai Chaap & Tandoori Soya Chaap', 5], ['Achari & Pudina Soya Chaap', 4]] },
  { n: 'paneer tikka|mushroom tikka|dal makhani|shahi paneer|paneer lababdar|paneer dilruba|malai kofta',                 w: 9,  variants: [['Paneer Tikka Tiranga & Mushroom Stuffed Tikka', 4], ['Dal Makhani, Paneer Tikka Lababdar & Malai Kofta', 5]] },
  { n: 'chilly chicken|lolly pop|chicken pakora|manchurian|spring roll|cheese finger|mushroom duplex|chopsuey',           w: 9,  variants: [['Chilly Chicken, Lolly Pop & Chicken Pakora', 5], ['Veg Spring Rolls, Cheese Chilly & Mushroom Duplex', 4]] },
  { n: 'noodles|hakka|singapori|soup|manchow|sweet corn|hot & sour|rai hut special',                                      w: 8,  variants: [['Rai Hut Special Noodles & Manchow Soup', 5], ['Chicken Hakka Noodles & Sweet Corn Soup', 4]] },
  { n: 'pizza|chilly paneer pizza|chicken salami|sandwich|jambo|pasta|masala fries',                                      w: 8,  variants: [['Rai Hut Special Pizza & Grilled Sandwiches', 5], ['Red/White Pasta & Masala Fries', 4]] },
  { n: 'biryani|fried rice|keema naan|cheese naan|kulcha|makki ki roti|shake|kulfi|gulab jamun',                          w: 9,  variants: [['Chicken/Mutton Biryani & Keema Naan with Gravy', 5], ['Cheese Naan with Gravy, Shakes & Garam Gulab Jamun', 4]] },
];

// Dedicated Local SEO Keywords covering Gurdaspur, Kootan, Kunt, Shri Hargobindpur & Tanda Rd
const SEO_KEYWORDS = [
  'best Punjabi dhaba in Gurdaspur',
  'RAI HUT Dhaba Gurdaspur Punjab',
  'butter chicken and naan on Tanda Road Gurdaspur',
  'soya chaap and tandoori chicken in Gurdaspur',
  'family hall restaurant near Kootan Gurdaspur',
  'best pizzas and grilled sandwiches in Gurdaspur 143527',
  'mutton rogan josh and biryani in Gurdaspur',
  'Chinese noodles and soup in Gurdaspur Punjab',
  'paneer tikka and dal makhani near Hargobindpur Road',
  'outdoor seating dhaba in Gurdaspur Punjab',
  'keema naan and kulcha in Kunt Gurdaspur',
  'budget friendly family restaurant in Gurdaspur',
  'fish fry and fish fingers on Tanda Road Gurdaspur',
  'top rated dhaba on Shri Hargobindpur Road',
  'best veg and non veg restaurant in Kootan Gurdaspur',
  'cold coffee shakes and gulab jamun in Gurdaspur',
];

const KEYWORD_PLACEMENTS = [
  'in the first half of the review (never as the very first words)',
  'somewhere naturally in the middle of the review',
  'near the end of the review',
  'wherever it blends most naturally into a sentence',
];

// Topics: id, prompt text, aur check regex — covering ALL 8 menu pages
const TOPICS = {
  location: {
    id: 'location',
    text: 'the convenient Gurdaspur highway location: easy to spot on Gurdaspur–Shri Hargobindpur–Tanda Rd in Kootan, Kunt, Punjab 143527 with family hall and outdoor seating',
    must: /gurdaspur|hargobindpur|tanda|kootan|kunt|punjab|143527|outdoor|family hall|location|dhaba/i,
  },
  soya_chaap: {
    id: 'soya_chaap',
    text: 'smoky Soya Chaap: Malai Chaap, Tandoori Chaap, Achari Chaap, Pudina Chaap and Masala Chaap served piping hot',
    must: /chaap|malai chaap|tandoori chaap|achari|pudina|masala chaap|soya/i,
  },
  tandoor_nonveg_fish: {
    id: 'tandoor_nonveg_fish',
    text: 'Tandoor Ke Angaro Se Non-Veg & Fish: Tandoori Chicken, Irani/Malai Chicken, Irani/Achari/Malai/Pudina/Haryali/Gulabi/Garlic Chicken Tikka, Seekh/Reshmi/Kastoori Kabab, Afgani Stuffed, Fish Pakora, Fish Tikka, Fish Fry, Fish Fingers, Fish Chilly, Fish + Chips and Fish Afgani',
    must: /tandoori chicken|tikka|kabab|reshmi|kastoori|afgani|fish|pakora|fry|fingers|chips/i,
  },
  indian_nonveg_mutton: {
    id: 'indian_nonveg_mutton',
    text: 'rich Indian Non-Veg & Mutton: Butter Chicken, Karahi Chicken, Rara Chicken, Cream/Lemon/Palak/Kali Mirch/Taka Tak/Malai Korma/Hyderabadi/Patiala Chicken, Special Desi Ghee Chicken Masala & Karahi, Fish Curry/Tikka Butter Masala, Mutton Curry, Mutton Rogan Josh, Palak/Achari/Keema Mutton, Egg Bhurji and Masala Omelet',
    must: /butter chicken|karahi chicken|rara|korma|patiala|desi ghee|mutton|rogan josh|keema|fish curry|egg bhurji|chicken|gravy/i,
  },
  veg_tandoor_mains: {
    id: 'veg_tandoor_mains',
    text: 'Tandoor Ke Angaro Se Veg & Indian Veg Mains: Paneer Tikka (Achari/Irani/Malai/Pudina/Tiranga), Mushroom Tikka (Stuffed/Irani/Achari), Veg Seekh Kabab, Dal Fry/Handi/Makhani/Yellow Dal Tadka, Shahi/Karahi/Butter/Lababdar/Dilruba/Malai Methi Paneer, Mushroom Butter Masala, Malai/Palak Kofta, Palak Corn/Chana and Channa Paneer',
    must: /paneer|mushroom|tikka|dal makhani|dal tadka|dal handi|shahi|lababdar|dilruba|kofta|channa|veg/i,
  },
  chinese_starters: {
    id: 'chinese_starters',
    text: 'Chinese Veg & Non-Veg starters: Veg/Cheese Manchurian, Veg Spring Rolls, Cheese Corn Roll, Veg Crispy, Veg/Cheese Cocktail Kabab, Cheese Finger, Golden Fried Baby Corn, Cheese/Mushroom Chilly, Mushroom Duplex, Chicken Corn Roll, American Chopsuey, Chicken Lolly Pop, Chicken Fry, Chilly Chicken (Boneless), Chicken Pakora Boneless, Golden Fry/Lemon/Garlic/Singapori Chicken',
    must: /chilly|manchurian|lolly pop|spring roll|corn roll|chopsuey|cheese finger|baby corn|mushroom duplex|chicken pakora|chinese/i,
  },
  noodles_soups: {
    id: 'noodles_soups',
    text: 'Veg/Non-Veg Noodles & Hot Soups: Veg/Hakka/Chilly Garlic/Cheese/Mushroom/Rai Hut Special Noodles, Egg/Chicken/Singapori/Garlic Chicken Noodles, plus Tomato, Sweet Corn, Hot & Sour, Manchow, Cream and Rai Hut Special Veg/Chicken Soups',
    must: /noodles|hakka|singapori|chilly garlic|soup|manchow|sweet corn|hot.*sour|tomato soup/i,
  },
  pizza_sandwich_pasta: {
    id: 'pizza_sandwich_pasta',
    text: 'Pizzas, Grilled Sandwiches, Pasta & Fries: Regular & Family Veg/Non-Veg Pizzas (Chilly Paneer, Cheese Corn, Veggie Delight, Five Topping, Chicken Salami/Sausage, Rai Hut Special Pizza), French/Masala Fries, Red/White Pasta and Veg/Cheese/Chilly Paneer/Chicken/Salami/Jambo Grilled Sandwiches',
    must: /pizza|sandwich|jambo|pasta|fries|masala fries|salami|sausage/i,
  },
  biryani_breads_sides: {
    id: 'biryani_breads_sides',
    text: 'Basmati Ka Khazana & Saath Main: Veg/Chicken/Mutton Biryani (with Gravy), Zeera/Veg/Cheese/Mushroom/Chicken Fried Rice, Makki Ki Roti, Missi Roti, Butter/Garlic/Pudina Naan, Lachha/Paneer Parantha, Onion/Garlic Kulcha, Cheese Naan with Gravy, Keema Naan with Gravy, Raita (Boondi/Pineapple/Mix Fruit) and Salads/Papad',
    must: /biryani|fried rice|zeera rice|rice|naan|cheese naan|keema naan|kulcha|parantha|makki|missi|raita|salad|papad/i,
  },
  shakes_desserts: {
    id: 'shakes_desserts',
    text: 'Cold Drinks, Shakes, Ice Cream & Sweets: Fresh Lemon Soda, Khara Soda, Tea/Hot Coffee, Vanilla/Strawberry/Chocolate/Mango Shakes, Cold Coffee, Ice Cream (Butter Scotch, Kulfi, Kaju Kishmish, Mix Fruit) and hot Garam Gulab Jamun',
    must: /shake|cold coffee|coffee|lemon soda|ice cream|kulfi|kaju kishmish|butter scotch|gulab jamun|cold drink/i,
  },
  family_value: {
    id: 'family_value',
    text: 'warm family hall, outdoor seating, all-you-can-eat comfort and pocket-friendly ₹200–400 value (do not mention exact rupee dish prices)',
    must: /family|family hall|outdoor|seating|value|affordable|budget|service|staff|dhaba/i,
  },
  repeat: {
    id: 'repeat',
    text: 'regular Gurdaspur dining favourite: visited with family and friends and always come back for hot Punjabi & multi-cuisine food before 11 PM',
    must: /again|regular|always|often|repeat|family|friends|recommend|gurdaspur/i,
  },
};

// Frontend rai-hut-dhaba-gurdaspur/app/page.js ke exact 13 synced short chip labels (with strict isolation & full menu details)
const CHIPS = {
  'All': {
    id: 'chip_all',
    text: 'overall Punjabi dhaba, family hall, North Indian, Tandoori, Soya Chaap, Chinese, Noodles, Pizzas, Sandwiches, Biryani, Naan and Shakes experience at RAI HUT Dhaba Gurdaspur',
    must: /dhaba|chicken|mutton|paneer|chaap|noodles|pizza|sandwich|biryani|naan|gurdaspur|tanda|family/i,
  },
  'Tandoori & Fish': {
    id: 'chip_tandoori_fish',
    text: 'Tandoor Ke Angaro Se Non-Veg & Fish: Tandoori Chicken, Irani/Malai Chicken, Chicken Tikka (Achari/Malai/Pudina/Haryali/Gulabi/Garlic), Seekh/Reshmi/Kastoori Kabab, Afgani Stuffed, Fish Pakora, Fish Tikka, Fish Fry, Fish Fingers, Fish Chilly, Fish + Chips and Fish Afgani',
    must: /tandoori|tikka|kabab|reshmi|kastoori|afgani|fish|pakora|fry|fingers|chips/i,
    forbid: /pizza|pasta|sandwich|noodles|gulab jamun|kulfi|milkshake/i,
    strictRule: 'Focus strictly on Tandoori Non-Veg starters (Tandoori Chicken, Chicken Tikka variants, Seekh/Reshmi/Kastoori Kabab, Afgani Stuffed) and Fish starters (Fish Pakora, Fish Tikka, Fish Fry, Fish Fingers, Fish Chilly, Fish + Chips, Fish Afgani). Do NOT mention Pizza, Pasta, Sandwiches, Noodles, or Shakes.',
    personas: [
      'a tandoori and fish lover in Gurdaspur who ordered Tandoori Chicken, Malai Chicken Tikka, Reshmi Kabab and Fish Fry, thrilled by the smoky charcoal flavour',
      'a group of friends on Tanda Road sharing Fish Pakora, Fish Fingers and Chicken Seekh Kabab, lively and genuine tone',
    ],
    buyerLines: [
      'You ordered Tandoori Chicken, Malai Chicken Tikka and Reshmi Kabab right off the tandoor.',
      'You tried Fish Pakora, Fish Tikka and Fish Fingers (8 Pcs) here.',
    ],
    openers: [
      'start with ordering Tandoori Chicken, Chicken Tikka or Fish starters at RAI HUT Dhaba',
      'start with the smoky charcoal flavour of their Tandoor Ke Angaro Se Non-Veg and Fish starters',
    ],
    middleFlows: [
      'highlight the juicy char on Tandoori Chicken, Seekh/Reshmi Kabab and crisp Fish Pakora / Fish Fry / Fish Fingers served hot with mint chutney',
    ],
    seoKeywords: [
      'fish fry and fish fingers on Tanda Road Gurdaspur',
      'soya chaap and tandoori chicken in Gurdaspur',
      'RAI HUT Dhaba Gurdaspur Punjab',
    ],
  },
  'Butter & Mutton': {
    id: 'chip_butter_mutton',
    text: 'rich Indian Non-Veg & Mutton mains: Butter Chicken, Karahi Chicken, Rara Chicken, Cream/Lemon/Palak/Kali Mirch/Patiala/Desi Ghee Chicken Masala, Fish Curry, Mutton Curry, Mutton Rogan Josh, Palak/Achari/Keema Mutton Curry and Egg Bhurji',
    must: /butter chicken|karahi|rara|korma|patiala|desi ghee|mutton|rogan josh|keema|fish curry|egg bhurji/i,
    forbid: /pizza|pasta|sandwich|noodles|milkshake|kulfi/i,
    strictRule: 'Focus strictly on Indian Non-Veg & Mutton curries (Butter Chicken, Karahi/Rara/Desi Ghee/Patiala Chicken, Mutton Rogan Josh, Palak/Achari/Keema Mutton, Fish Curry — may briefly mention pairing with Naan or Roti). Do NOT mention Pizza, Pasta, Sandwiches, Noodles, or Shakes.',
    personas: [
      'a Punjabi food lover in Gurdaspur who ordered Butter Chicken, Desi Ghee Karahi Chicken and Mutton Rogan Josh, deeply satisfied with the rich authentic gravy',
    ],
    buyerLines: [
      'You ordered Butter Chicken, Special Desi Ghee Karahi Chicken and Mutton Rogan Josh with Garlic Naan.',
      'You tried Rara Chicken, Chicken Patiala Special and Keema Mutton Curry here.',
    ],
    openers: [
      'start with ordering Butter Chicken, Desi Ghee Karahi Chicken or Mutton Rogan Josh at RAI HUT Dhaba',
      'start with how rich, tender and authentic the Punjabi non-veg gravies tasted',
    ],
    middleFlows: [
      'highlight the rich creamy Butter Chicken, bold Desi Ghee Karahi Chicken and tender Mutton Rogan Josh / Keema Mutton Curry',
    ],
    seoKeywords: [
      'butter chicken and naan on Tanda Road Gurdaspur',
      'mutton rogan josh and biryani in Gurdaspur',
      'RAI HUT Dhaba Gurdaspur Punjab',
    ],
  },
  'Soya Chaap': {
    id: 'chip_chaap',
    text: 'smoky Soya Chaap varieties: Malai Chaap, Tandoori Chaap, Achari Chaap, Pudina Chaap and Masala Chaap',
    must: /chaap|soya|malai chaap|tandoori chaap|achari|pudina|masala chaap/i,
    forbid: /mutton|fish|pizza|pasta|noodles|biryani/i,
    strictRule: 'Focus strictly on Soya Chaap (Malai Chaap, Tandoori Chaap, Achari Chaap, Pudina Chaap, Masala Chaap). Do NOT mention Mutton, Fish, Pizza, Pasta, Noodles, or Biryani.',
    personas: [
      'a chaap lover in Gurdaspur who tried Malai Chaap, Tandoori Chaap and Achari Chaap at RAI HUT Dhaba, pleased with the smoky softness',
    ],
    buyerLines: [
      'You ordered Malai Chaap, Tandoori Chaap and Pudina Chaap here.',
    ],
    openers: [
      'start with ordering Malai Chaap or Tandoori Soya Chaap at RAI HUT Dhaba in Gurdaspur',
      'start with how creamy, smoky and juicy the Soya Chaap starters tasted',
    ],
    middleFlows: [
      'mention the rich marination and tender texture across Malai, Tandoori, Achari, Pudina and Masala Chaap',
    ],
    seoKeywords: [
      'soya chaap and tandoori chicken in Gurdaspur',
      'RAI HUT Dhaba Gurdaspur Punjab',
      'best Punjabi dhaba in Gurdaspur',
    ],
  },
  'Paneer & Dal': {
    id: 'chip_paneer_dal',
    text: 'Tandoor Veg & Indian Veg Mains: Paneer Tikka (Achari/Irani/Malai/Pudina/Tiranga), Mushroom Stuffed Tikka, Veg Seekh Kabab, Dal Fry/Handi/Makhani/Yellow Dal Tadka, Shahi/Karahi/Butter/Lababdar/Dilruba/Malai Methi Paneer, Karahi Mushroom, Malai/Palak Kofta, Palak Corn and Channa Paneer',
    must: /paneer|mushroom|dal makhani|dal tadka|dal handi|dal fry|kofta|channa|tikka|veg seekh/i,
    forbid: /mutton|fish|chicken|egg|pizza|pasta|noodles/i,
    strictRule: 'Focus strictly on Pure-Veg Tandoor & Indian Veg Mains (Paneer Tikka Tiranga, Mushroom Stuffed Tikka, Dal Makhani, Yellow Dal Tadka, Shahi/Karahi/Lababdar/Dilruba Paneer, Malai Kofta, Channa Paneer). NEVER mention chicken, mutton, fish, egg, pizza, or noodles.',
    personas: [
      'a vegetarian family diner in Gurdaspur who loved the Dal Makhani, Paneer Tikka Lababdar, Paneer Tikka Tiranga and Malai Kofta',
    ],
    buyerLines: [
      'You ordered Paneer Tikka Tiranga, Dal Makhani and Paneer Tikka Lababdar with family.',
      'You had Mushroom Stuffed Tikka, Malai Kofta and Paneer Malai Methi here.',
    ],
    openers: [
      'start with ordering Paneer Tikka, Dal Makhani or Veg mains at RAI HUT Dhaba Gurdaspur',
      'start with how soft the paneer and rich the Dal Makhani and Veg gravies tasted',
    ],
    middleFlows: [
      'highlight the creamy Dal Makhani, flavourful Paneer Tikka Lababdar / Dilruba, smoky Paneer/Mushroom Tikka and soft Malai Kofta',
    ],
    seoKeywords: [
      'paneer tikka and dal makhani near Hargobindpur Road',
      'best veg and non veg restaurant in Kootan Gurdaspur',
      'RAI HUT Dhaba Gurdaspur Punjab',
    ],
  },
  'Chinese & Rolls': {
    id: 'chip_chinese',
    text: 'Chinese Veg & Non-Veg starters: Veg/Cheese Manchurian, Veg Spring Rolls, Cheese Corn Roll, Veg Crispy, Cheese Cocktail Kabab, Cheese Finger, Golden Fried Baby Corn, Cheese/Mushroom Chilly, Mushroom Duplex, Chicken Corn Roll, American Chopsuey, Chicken Lolly Pop, Chicken Pakora Boneless, Chilly/Lemon/Garlic/Singapori Chicken',
    must: /chilly|manchurian|lolly pop|spring roll|corn roll|chopsuey|cheese finger|baby corn|mushroom duplex|chicken pakora|veg crispy|chinese/i,
    forbid: /mutton|rogan josh|dal makhani|pizza|biryani|gulab jamun/i,
    strictRule: 'Focus strictly on Chinese Veg & Non-Veg starters (Manchurian, Spring Rolls, Cheese/Chicken Corn Roll, Veg Crispy, Cheese Finger, Golden Fried Baby Corn, Mushroom Duplex, Chopsuey, Chicken Lolly Pop, Chilly Chicken, Chicken Pakora Boneless). Do NOT mention Mutton, Dal Makhani, Pizza, or Biryani.',
    personas: [
      'friends hanging out at RAI HUT Dhaba sharing Veg Spring Rolls, Cheese Finger, Mushroom Duplex, Chilly Chicken and Chicken Lolly Pop, upbeat tone',
    ],
    buyerLines: [
      'You ordered Chilly Chicken Boneless, Chicken Lolly Pop and American Chopsuey.',
      'You shared Veg Spring Rolls, Cheese Chilly, Cheese Finger and Mushroom Duplex.',
    ],
    openers: [
      'start with ordering Chinese starters like Chilly Chicken, Spring Rolls or Mushroom Duplex here',
      'start with how crispy, saucy and well-seasoned the Chinese veg and non-veg starters tasted',
    ],
    middleFlows: [
      'highlight the crunchy Veg Spring Rolls, Cheese Finger, Golden Fried Baby Corn and zesty Chilly Chicken / Chicken Lolly Pop',
    ],
    seoKeywords: [
      'Chinese noodles and soup in Gurdaspur Punjab',
      'RAI HUT Dhaba Gurdaspur Punjab',
      'best Punjabi dhaba in Gurdaspur',
    ],
  },
  'Noodles & Soups': {
    id: 'chip_noodles_soup',
    text: 'Veg & Non-Veg Noodles (Hakka, Chilly Garlic, Cheese, Mushroom, Egg, Chicken, Singapori, Rai Hut Special) and hot Veg/Chicken Soups (Tomato, Sweet Corn, Hot & Sour, Manchow, Cream, Rai Hut Special)',
    must: /noodles|hakka|singapori|chilly garlic|soup|manchow|sweet corn|hot.*sour|tomato soup/i,
    forbid: /mutton|rogan josh|dal makhani|pizza|biryani|gulab jamun/i,
    strictRule: 'Focus strictly on Veg/Non-Veg Noodles and Veg/Non-Veg Soups from the menu. Do NOT mention Mutton, Dal Makhani, Pizza, or Biryani.',
    personas: [
      'a diner in Gurdaspur who loved starting with hot Manchow / Sweet Corn Soup followed by Rai Hut Special Noodles and Chicken Hakka Noodles',
    ],
    buyerLines: [
      'You ordered Chicken Manchow Soup and Rai Hut Special Chicken Noodles.',
      'You had Veg Hot & Sour Soup and Veg Chilly Garlic / Hakka Noodles here.',
    ],
    openers: [
      'start with ordering hot Manchow or Sweet Corn Soup and Noodles at RAI HUT Dhaba',
      'start with how flavourful and wok-tossed the Rai Hut Special Noodles tasted',
    ],
    middleFlows: [
      'mention the comforting warmth of Veg/Chicken Manchow and Sweet Corn Soup alongside non-sticky Hakka, Singapori and Chilly Garlic Noodles',
    ],
    seoKeywords: [
      'Chinese noodles and soup in Gurdaspur Punjab',
      'RAI HUT Dhaba Gurdaspur Punjab',
      'top rated dhaba on Shri Hargobindpur Road',
    ],
  },
  'Pizzas & Pasta': {
    id: 'chip_pizza_pasta',
    text: 'Regular & Family Veg/Non-Veg Pizzas (Chilly Paneer, Cheese Corn, Veggie Delight, Five Topping, Chicken Salami/Sausage, Rai Hut Special Pizza), Grilled Sandwiches (Cheese, Chilly Paneer, Chicken, Salami, Jambo), Red/White Pasta and French/Masala Fries',
    must: /pizza|sandwich|jambo|pasta|fries|masala fries|salami|sausage/i,
    forbid: /mutton|rogan josh|dal makhani|fish curry|biryani|makki/i,
    strictRule: 'Focus strictly on Veg & Non-Veg Pizzas, Grilled Sandwiches, Red/White Pasta and French/Masala Fries. Do NOT mention Mutton, Dal Makhani, Fish Curry, or Biryani.',
    personas: [
      'college friends or a family with kids in Gurdaspur enjoying Rai Hut Special Pizza, Chilly Paneer Grilled Sandwich, White Pasta and Masala Fries',
    ],
    buyerLines: [
      'You ordered Rai Hut Special Pizza, White Pasta and Masala Fries.',
      'You tried Chicken Salami Cheese Pizza and Chicken Jambo Grilled Sandwich here.',
    ],
    openers: [
      'start with ordering Pizzas, Grilled Sandwiches or Pasta at RAI HUT Dhaba in Gurdaspur',
      'start with how cheesy and loaded the Regular/Family pizzas and Jambo grilled sandwiches tasted',
    ],
    middleFlows: [
      'highlight the crisp crust and generous toppings on Chilly Paneer / Chicken Delight / Rai Hut Special Pizza alongside creamy Red/White Pasta and crisp Grilled Sandwiches',
    ],
    seoKeywords: [
      'best pizzas and grilled sandwiches in Gurdaspur 143527',
      'RAI HUT Dhaba Gurdaspur Punjab',
      'budget friendly family restaurant in Gurdaspur',
    ],
  },
  'Biryani & Rice': {
    id: 'chip_biryani',
    text: 'Basmati Ka Khazana: Chicken Biryani (with Gravy), Mutton Biryani (with Gravy), Veg Biryani (with Gravy), Zeera Rice and Veg/Cheese/Mushroom/Chicken Fried Rice',
    must: /biryani|fried rice|zeera rice|rice|basmati/i,
    forbid: /pizza|pasta|sandwich|milkshake|kulfi/i,
    strictRule: 'Focus strictly on Basmati Ka Khazana (Chicken/Mutton/Veg Biryani with Gravy, Zeera Rice, Veg/Cheese/Mushroom/Chicken Fried Rice). Do NOT mention Pizza, Pasta, Sandwiches, or Shakes.',
    personas: [
      'a biryani fan in Gurdaspur who loved the aromatic Chicken Biryani and Mutton Biryani served with rich gravy',
    ],
    buyerLines: [
      'You ordered Chicken Biryani (with Gravy) and Mutton Biryani here.',
      'You tried Veg Biryani (with Gravy) and Cheese/Mushroom Fried Rice.',
    ],
    openers: [
      'start with ordering Chicken Biryani, Mutton Biryani or Fried Rice at RAI HUT Dhaba',
      'start with the fragrant long-grain basmati rice and tasty gravy served with their Biryani',
    ],
    middleFlows: [
      'highlight the aromatic spices, tender meat and rich side gravy that made the Chicken/Mutton/Veg Biryani super filling',
    ],
    seoKeywords: [
      'mutton rogan josh and biryani in Gurdaspur',
      'RAI HUT Dhaba Gurdaspur Punjab',
      'best Punjabi dhaba in Gurdaspur',
    ],
  },
  'Naan & Kulcha': {
    id: 'chip_breads',
    text: 'Saath Main Breads & Sides: Butter/Garlic/Garlic Pudina Naan, Onion/Onion Garlic Kulcha, Cheese Naan with Gravy, Keema Naan with Gravy, Makki Ki Roti, Missi Roti, Lachha/Paneer/Mix Parantha with Curd, plus Raita, Russian/Punjabi Salad and Masala Papad',
    must: /naan|cheese naan|keema naan|kulcha|parantha|makki|missi|roti|raita|salad|papad/i,
    forbid: /pizza|pasta|noodles|milkshake|kulfi/i,
    strictRule: 'Focus strictly on Saath Main Breads (Butter/Garlic/Pudina Naan, Cheese Naan with Gravy, Keema Naan with Gravy, Onion/Garlic Kulcha, Makki Ki Roti, Missi Roti, Lachha/Paneer Parantha) and Raita/Salad/Papad. Do NOT mention Pizza, Pasta, Noodles, or Shakes.',
    personas: [
      'a Punjabi foodie in Gurdaspur who loved the crisp Onion Garlic Kulcha, Cheese Naan with Gravy, Keema Naan with Gravy and Makki Ki Roti',
    ],
    buyerLines: [
      'You ordered Keema Naan with Gravy, Cheese Naan with Gravy and Onion Garlic Kulcha.',
      'You had Makki Ki Roti, Missi Roti, Boondi Raita and Masala Papad here.',
    ],
    openers: [
      'start with how crisp and well-stuffed the Cheese Naan, Keema Naan with Gravy and Kulchas tasted',
      'start with loving the fresh tandoori breads like Garlic Pudina Naan, Makki Ki Roti and Lachha Parantha',
    ],
    middleFlows: [
      'mention how freshly baked the Naans, Onion Garlic Kulcha and Paranthas arrived alongside refreshing Pineapple/Boondi Raita and Sirka Onion',
    ],
    seoKeywords: [
      'keema naan and kulcha in Kunt Gurdaspur',
      'butter chicken and naan on Tanda Road Gurdaspur',
      'RAI HUT Dhaba Gurdaspur Punjab',
    ],
  },
  'Shakes & Sweets': {
    id: 'chip_shakes_sweets',
    text: 'Cold Drinks, Shakes, Ice Cream & Sweets: Vanilla/Strawberry/Chocolate/Mango Shakes, Cold Coffee, Fresh Lemon Soda, Hot Coffee/Tea, Ice Cream (Butter Scotch, Kulfi, Kaju Kishmish, Mix Fruit) and hot Garam Gulab Jamun',
    must: /shake|cold coffee|coffee|lemon soda|ice cream|kulfi|kaju kishmish|butter scotch|gulab jamun|cold drink/i,
    forbid: /mutton|fish curry|keema|rogan josh/i,
    strictRule: 'Focus strictly on Shakes, Cold Coffee, Fresh Lemon Soda, Tea/Coffee, Ice Cream (Kulfi, Kaju Kishmish, Butter Scotch) and Garam Gulab Jamun. Do NOT mention Mutton, Fish Curry, or Keema.',
    personas: [
      'a dessert and beverage lover in Gurdaspur who finished dinner with thick Chocolate/Mango Shake, Cold Coffee, Kulfi and hot Garam Gulab Jamun',
    ],
    buyerLines: [
      'You ordered Chocolate Shake, Cold Coffee and hot Garam Gulab Jamun (2 Pcs).',
      'You tried Fresh Lemon Soda, Kulfi and Kaju Kishmish Ice Cream here.',
    ],
    openers: [
      'start with enjoying thick Shakes, Cold Coffee or hot Garam Gulab Jamun at RAI HUT Dhaba',
    ],
    middleFlows: [
      'highlight the thick creamy shakes, refreshing Fresh Lemon Soda and melt-in-mouth Garam Gulab Jamun and Kulfi',
    ],
    seoKeywords: [
      'cold coffee shakes and gulab jamun in Gurdaspur',
      'RAI HUT Dhaba Gurdaspur Punjab',
      'budget friendly family restaurant in Gurdaspur',
    ],
  },
  'Family & Outdoor': {
    id: 'chip_family_outdoor',
    text: 'warm family hall, pleasant outdoor seating, all-you-can-eat comfort, attentive service and budget-friendly ₹200–400 dining',
    must: /family|family hall|outdoor|seating|service|budget|affordable|dhaba/i,
  },
  'Tanda Rd Gurdaspur': {
    id: 'chip_location',
    text: 'convenient location on Gurdaspur–Shri Hargobindpur–Tanda Rd in Kootan, Kunt, Punjab 143527',
    must: /gurdaspur|hargobindpur|tanda|kootan|kunt|punjab|143527|location/i,
  },
};

const ALL_TOPICS = [
  'location', 'soya_chaap', 'tandoor_nonveg_fish', 'indian_nonveg_mutton',
  'veg_tandoor_mains', 'chinese_starters', 'noodles_soups',
  'pizza_sandwich_pasta', 'biryani_breads_sides', 'shakes_desserts',
  'family_value', 'repeat',
];

const SUPPORTING_TOPICS = ['location', 'family_value', 'repeat'];

const PERSONAS = [
  { id: 'punjabi_family', cls: 'upper', text: 'a Punjabi family from Gurdaspur dining in the family hall at RAI HUT Dhaba, warm and appreciative of both veg and non-veg variety' },
  { id: 'highway_traveller', cls: 'middle', text: 'a traveller on Gurdaspur–Shri Hargobindpur–Tanda Road stopping for hot dhaba food and outdoor seating, crisp and satisfied tone' },
  { id: 'local_kootan', cls: 'mass', text: 'a local resident near Kootan / Kunt Gurdaspur, speaks plain and natural, short sentences, a little loose grammar is fine' },
  { id: 'friends_group', cls: 'middle', text: 'a group of friends sharing Tandoori Chicken, Soya Chaap, Rai Hut Special Pizza, Noodles and Cold Coffee, upbeat and casual tone' },
  { id: 'blunt', cls: 'mass', text: 'a straightforward no-nonsense foodie, few words, says only what tasted great and felt worth the money' },
];

const WRITING_STYLES = [
  'neat spelling and proper grammar',
  'casual WhatsApp-style typing, relaxed',
  'all small letters, casual typing, no capital letters',
  'simple and direct everyday typing',
];

const HINGLISH_LEVELS = [
  'mostly Hindi/Punjabi-friendly Roman words with English dish names like Butter Chicken, Soya Chaap, Paneer Tikka, Pizza, Biryani, Naan, Shake',
  'half Hindi, half English words',
  'Hindi grammar with common food words in English',
];

const OPENERS = [
  'start with what you ordered at RAI HUT Dhaba (Butter Chicken, Tandoori Chicken, Soya Chaap, Paneer Tikka, Mutton Rogan Josh, Pizza, Noodles or Biryani)',
  'start with stopping on Gurdaspur–Shri Hargobindpur–Tanda Road near Kootan',
  'start with the welcoming family hall and pleasant outdoor seating',
  'start with how big and varied the veg and non-veg menu is',
  'start in the middle of a thought, casually',
  'start with your plain verdict in your own words',
];

const MIDDLE_FLOWS = [
  'mention the smoky Tandoori Chicken, Fish Tikka/Fry, Malai Soya Chaap or rich Desi Ghee Butter/Karahi Chicken and Mutton Rogan Josh',
  'highlight the pure-veg options like Paneer Tikka Tiranga, Mushroom Stuffed Tikka, Dal Makhani, Paneer Lababdar and Malai Kofta',
  'describe the variety of Chinese starters (Spring Rolls, Chilly Chicken, Mushroom Duplex), Hakka Noodles, Manchow Soup, Pizzas and Jambo Grilled Sandwiches',
  'talk about the Chicken/Mutton Biryani with Gravy, Keema/Cheese Naan with Gravy, Onion Garlic Kulcha, Shakes and hot Garam Gulab Jamun',
];

const ENDINGS = [
  'end with a small thanks to the RAI HUT Dhaba team',
  'end by recommending RAI HUT Dhaba to families and travellers in Gurdaspur',
  'end by saying you will definitely stop by again on Tanda Road',
  'just stop naturally after your last point, no wrap-up line',
];

const BUYER_LINES = [
  'You had Butter Chicken, Desi Ghee Karahi Chicken, Garlic Naan and Soya Chaap here.',
  'You ordered Tandoori Chicken, Fish Fry, Mutton Biryani and Garam Gulab Jamun with family.',
  'You shared Rai Hut Special Pizza, Chilly Paneer Grilled Sandwich, Noodles and Cold Coffee with friends.',
  'You tried Dal Makhani, Paneer Tikka Lababdar, Cheese Naan with Gravy and Boondi Raita.',
];

const EXAMPLES = {
  ENGLISH: [
    'Loved the Butter Chicken, Garlic Naan and outdoor seating at RAI HUT Dhaba in Gurdaspur.',
    'Stopped on Tanda Road near Kootan for Tandoori Chicken, Paneer Tikka and Mutton Biryani, hot food and fair prices.',
    'Visited RAI HUT Dhaba on Gurdaspur–Shri Hargobindpur–Tanda Road with family and was impressed by the huge veg and non-veg menu. We ordered Malai Soya Chaap, Desi Ghee Karahi Chicken, Cheese Naan with Gravy, Chicken Noodles and Garam Gulab Jamun. Everything came out piping hot, the family hall felt comfortable and the ₹200–400 range is very pocket-friendly.',
  ],
  HINGLISH: [
    'gurdaspur tanda road par RAI HUT Dhaba ka butter chicken aur naan kaafi tasty laga.',
    'kootan ke paas family ke saath paneer tikka, fish fry, biryani aur cold coffee li thi, service aur seating dono achhe mile.',
    'gurdaspur me Shri Hargobindpur Tanda Road par RAI HUT Dhaba gaye the family dinner ke liye. Menu me soya chaap, tandoori chicken, dal makhani, noodles, pizza aur keema naan with gravy sab options the. Khana garam aur fresh serve hua aur garam gulab jamun ne meal perfect bana diya.',
  ],
};

/* =====================================================================
   ENGINE  (Master Length Rotation + Single-Keyword Selection + Strict Alignment)
   ===================================================================== */
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const chance = (p) => Math.random() < p;
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const countWords = (t) => t.trim().split(/\s+/).filter(Boolean).length;

function pickWeighted(items) {
  const total = items.reduce((s, i) => s + i.w, 0);
  let r = Math.random() * total;
  for (const i of items) {
    if ((r -= i.w) <= 0) return i;
  }
  return items[0];
}

function pickModel(recentModels) {
  const flat = [];
  for (const sr of MODEL_SERIES) {
    const total = sr.variants.reduce((a, v) => a + v[1], 0);
    for (const [name, vw] of sr.variants) {
      if (recentModels.includes(name)) continue;
      flat.push({ name, series: sr.n, w: sr.w * (vw / total) });
    }
  }
  return pickWeighted(flat.length ? flat : [{ name: MODEL_SERIES[0].variants[0][0], series: MODEL_SERIES[0].n, w: 1 }]);
}

const LENGTHS = [
  { w: 11, lines: 1, bucket: 'short',  min: 9,  max: 15,  rule: 'STRICTLY ONE short line (1 crisp sentence, 10 to 15 words total). Be super brief and direct.' },
  { w: 20, lines: 2, bucket: 'short',  min: 16, max: 24,  rule: 'STRICTLY TWO short lines (1 to 2 crisp sentences, 17 to 23 words total). Keep it short and punchy.' },
  { w: 15, lines: 3, bucket: 'medium', min: 26, max: 35,  rule: 'THREE lines (2 natural sentences, 27 to 34 words total).' },
  { w: 16, lines: 4, bucket: 'medium', min: 37, max: 47,  rule: 'FOUR lines (3 sentences, 38 to 46 words total).' },
  { w: 11, lines: 5, bucket: 'medium', min: 49, max: 60,  rule: 'FIVE lines (3 to 4 sentences, 50 to 59 words total).' },
  { w: 12, lines: 6, bucket: 'long',   min: 62, max: 74,  rule: 'SIX detailed lines (4 sentences, 63 to 73 words total). Share concrete details about the dishes ordered, taste, family hall/outdoor seating and value.' },
  { w: 9,  lines: 7, bucket: 'long',   min: 75, max: 88,  rule: 'SEVEN detailed lines (4 to 5 sentences, 76 to 87 words total). Tell the full dining experience on Gurdaspur–Tanda Road from the dishes tried to hot serving, ambiance and pocket-friendly value.' },
  { w: 6,  lines: 8, bucket: 'long',   min: 89, max: 105, rule: 'EIGHT rich lines (5 to 6 sentences, 90 to 103 words total). Write a thorough heartfelt dining story covering the visit, exact veg/non-veg menu items tried, freshness, family hall comfort and why you recommend RAI HUT Dhaba.' },
];

const SERVER_LENGTHS = [];

function chooseLength(recent, minLines = 1) {
  const history = recent.length ? recent : SERVER_LENGTHS;
  const lastEntries = history.filter((r) => r && r.lines).slice(-3);
  const lastLines = lastEntries.map((r) => r.lines);
  const lastBucket = lastEntries.length
    ? lastEntries[lastEntries.length - 1].bucket ||
      (lastEntries[lastEntries.length - 1].lines <= 2
        ? 'short'
        : lastEntries[lastEntries.length - 1].lines <= 5
          ? 'medium'
          : 'long')
    : null;
  const recentBuckets = lastEntries.slice(-2).map(
    (r) => r.bucket || (r.lines <= 2 ? 'short' : r.lines <= 5 ? 'medium' : 'long')
  );

  let pool = LENGTHS.filter((x) => x.lines >= minLines);

  if (lastBucket) {
    const diffBucket = pool.filter((x) => x.bucket !== lastBucket);
    if (diffBucket.length) pool = diffBucket;
  }

  if (recentBuckets.length === 2 && recentBuckets[0] !== recentBuckets[1]) {
    const thirdBucket = pool.filter((x) => !recentBuckets.includes(x.bucket));
    if (thirdBucket.length && chance(0.82)) {
      pool = thirdBucket;
    }
  }

  const freshLines = pool.filter((x) => !lastLines.includes(x.lines));
  if (freshLines.length) pool = freshLines;

  return pickWeighted(pool);
}

function choosePersona(recent) {
  const lastVoices = recent.map((r) => r.voice).filter(Boolean).slice(-12);
  const lastClass = recent.map((r) => r.cls).filter(Boolean).slice(-2);

  let pool = PERSONAS.filter((v) => !lastVoices.includes(v.id));
  if (lastClass.length === 2 && lastClass[0] === lastClass[1]) {
    const diffClass = pool.filter((v) => v.cls !== lastClass[1]);
    if (diffClass.length) pool = diffClass;
  }
  return pick(pool.length ? pool : PERSONAS);
}

function chooseTopic(recent) {
  const last = recent.map((r) => r.topic).filter(Boolean).slice(-12);
  const pool = ALL_TOPICS.filter((t) => !last.includes(t));
  return TOPICS[pick(pool.length ? pool : ALL_TOPICS)];
}

function chosenChips(body) {
  const labels = Array.isArray(body.selectedChips) ? body.selectedChips : [];
  const valid = labels.filter((l) => typeof l === 'string' && CHIPS[l]).slice(0, 1);
  return valid.map((l) => ({ label: l, ...CHIPS[l] }));
}

function chooseFrom(list, key, recent, n = 8) {
  const last = recent.map((r) => r[key]).filter((v) => v !== undefined && v !== null).slice(-n);
  const pool = list.filter((x) => !last.includes(x));
  return pick(pool.length ? pool : list);
}

const SERVER_KWS = [];

function chooseKeyword(recent, allowedList = SEO_KEYWORDS) {
  let used = recent.map((r) => r.seo).filter(Boolean).slice(-15);
  if (!used.length) used = SERVER_KWS.slice(-15);
  const pool = allowedList.filter((k) => !used.includes(k));
  return pick(pool.length ? pool : allowedList);
}

const BANNED_OPENINGS = [
  'Great', 'Best', 'Amazing', 'Excellent', 'Highly recommend', 'Bhai', 'Superb', 'Awesome', 'The staff here',
  'Outstanding', 'Fantastic', 'Wonderful', 'Perfect', 'Must visit', 'Trust me',
];

const AI_PHRASES = /seamless|hassle[- ]free|top[- ]notch|look no further|go-to|game[- ]changer|one[- ]stop|unparalleled|exceptional|impeccable|commendable|must[- ]visit|highly recommended|hands down|truly|delighted|kudos|—|–/i;

const DANGLING = new Set([
  'to', 'aur', 'ki', 'ke', 'ka', 'se', 'me', 'mein', 'par', 'pe', 'ko', 'toh',
  'and', 'but', 'the', 'a', 'an', 'of', 'in', 'on', 'for', 'with', 'at', 'that',
  'so', 'if', 'or', 'because', 'jo', 'jab', 'agar', 'lekin', 'ya', 'jaise', 'kyunki',
]);

const HINDI_WORDS = new Set([
  'hai', 'hain', 'nahi', 'nahin', 'bahut', 'bohot', 'bhot', 'mera', 'meri', 'mere', 'mujhe', 'hume',
  'aur', 'ki', 'ke', 'ka', 'ko', 'se', 'par', 'pe', 'tha', 'thi', 'kiya', 'mila', 'mil', 'gaya', 'gayi',
  'liya', 'wala', 'wale', 'jo', 'kaafi', 'accha', 'acha', 'achha', 'sach', 'yahan', 'yaha', 'kar', 'karke', 'raha',
  'rahe', 'rahi', 'laga', 'lagi', 'bilkul', 'ekdum', 'sab', 'kuch', 'koi', 'phir', 'fir', 'bhi', 'toh', 'lekin',
  'isliye', 'abhi', 'dekh', 'dekha', 'diya', 'dikhaya', 'samjhaya', 'sahi', 'khana', 'garam', 'aap', 'aapne',
  'paise', 'kam', 'jyada', 'zyada', 'badhiya', 'mast', 'yaar', 'mein', 'yeh', 'ye', 'woh', 'wo', 'ne', 'hu', 'hun', 'tak', 'wahan', 'sabse',
]);

const KW_STOP_WORDS = new Set([
  'rai', 'hut', 'dhaba', 'gurdaspur', 'punjab', 'tanda', 'hargobindpur',
  'kootan', 'kunt', 'best', 'near', 'in', 'and', 'for', 'road',
]);

const HISTORY = [];
const HITS = new Map();

const openingOf = (text) => text.toLowerCase().replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(Boolean).slice(0, 3).join(' ');
const wordSet = (t) =>
  new Set(
    t
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2 && !KW_STOP_WORDS.has(w))
  );

function tooSimilar(text, recentOpenings) {
  const open = openingOf(text);
  if (recentOpenings.includes(open)) return true;
  const ws = wordSet(text);
  for (const h of HISTORY) {
    if (h.open === open) return true;
    if (ws.size < 7 || h.ws.size < 7) continue;
    let inter = 0;
    for (const w of ws) if (h.ws.has(w)) inter++;
    const union = ws.size + h.ws.size - inter || 1;
    if (inter / union > 0.36) return true;
  }
  return false;
}

function remember(text) {
  HISTORY.push({ open: openingOf(text), ws: wordSet(text) });
  while (HISTORY.length > HISTORY_SIZE) HISTORY.shift();
}

function rateLimited(request) {
  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const arr = (HITS.get(ip) || []).filter((t) => now - t < 5 * 60 * 1000);
  arr.push(now);
  HITS.set(ip, arr);
  if (HITS.size > 2000) {
    for (const [k, v] of HITS) if (!v.some((t) => now - t < 5 * 60 * 1000)) HITS.delete(k);
  }
  return arr.length > 35;
}

function scrubRobotic(text) {
  const startedUpper = /^[A-Z]/.test(text);
  let t = text
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\btruly\s+/gi, '')
    .replace(/\bseamless(ly)?\b/gi, (m, ly) => (ly ? 'smoothly' : 'smooth'))
    .replace(/\bhassle[- ]free\b/gi, 'easy')
    .replace(/\btop[- ]notch\b/gi, 'very good')
    .replace(/\bexceptional(ly)?\b/gi, (m, ly) => (ly ? 'very' : 'very good'))
    .replace(/\bimpeccabl(e|y)\b/gi, (m, e) => (e === 'y' ? 'very well' : 'very good'))
    .replace(/\bcommendable\b/gi, 'good')
    .replace(/\bunparalleled\b/gi, 'very good')
    .replace(/\bgo-to\b/gi, 'favourite')
    .replace(/\bgame[- ]changer\b/gi, 'big plus')
    .replace(/\bone[- ]stop\b/gi, 'complete')
    .replace(/\bmust[- ]visit\b/gi, 'worth visiting')
    .replace(/\bhighly recommended\b/gi, 'recommended')
    .replace(/\bhands down,?\s*/gi, '')
    .replace(/\bdelighted\b/gi, 'happy')
    .replace(/\bkudos( to)?\b/gi, (m, to) => (to ? 'thanks to' : 'thanks'));
  t = t.replace(/\s{2,}/g, ' ').replace(/\s+([.,])/g, '$1').trim();
  if (startedUpper && /^[a-z]/.test(t)) t = t[0].toUpperCase() + t.slice(1);
  return t;
}

function cleanReview(text, useFullStop) {
  let t = text
    .replace(/[*#]/g, '')
    .replace(/^["'`\s]+|["'`\s]+$/g, '')
    .replace(/\s*\n+\s*/g, ' ')
    .replace(/[—–]/g, ', ');

  if (useFullStop) {
    t = t
      .replace(/!+/g, '.')
      .replace(/\.{2,}|…/g, '.')
      .replace(/\s+([.,])/g, '$1')
      .replace(/\.(?=[A-Za-z])/g, '. ')
      .replace(/\.\s*\./g, '.')
      .replace(/,\s*\./g, '.');
  } else {
    t = t
      .replace(/!+/g, ',')
      .replace(/\.{2,}|…/g, ' ')
      .replace(/\.\s+/g, ', ')
      .replace(/\.+$/g, '');
  }

  return t
    .replace(/,\s*,/g, ',')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function fixCutOff(text) {
  let parts = text.trim().replace(/[,\-\s]+$/g, '').split(/\s+/);
  while (parts.length > 5) {
    const last = parts[parts.length - 1].toLowerCase().replace(/[^a-z]/g, '');
    if (!DANGLING.has(last)) break;
    parts.pop();
    parts = parts.join(' ').replace(/[,\-\s]+$/g, '').split(/\s+/);
  }
  return parts.join(' ');
}

function trimToLimit(text, maxWords, stillOk) {
  const m = text.match(/^([\s\S]*?)([\s\uFE0F\u200D\p{Extended_Pictographic}]*)$/u);
  const core = m ? m[1].trim() : text;
  const tail = m ? m[2].trim() : '';
  const sentences = core.split(/(?<=[.,])\s+/).filter(Boolean);

  while (countWords(sentences.join(' ')) > maxWords && sentences.length > 2) {
    let removed = false;
    for (let i = sentences.length - 1; i >= 1; i--) {
      const test = sentences.filter((_, j) => j !== i).join(' ');
      if (!stillOk(test)) continue;
      sentences.splice(i, 1);
      removed = true;
      break;
    }
    if (!removed) break;
  }
  const out = sentences.join(' ');
  return tail ? `${out} ${tail}` : out;
}

function finalizeReview(text, useFullStop) {
  const m = text.match(/^([\s\S]*?)([\s\p{Extended_Pictographic}\uFE0F\u200D]*)$/u);
  let core = (m ? m[1] : text).replace(/[,;:\-\s]+$/g, '').trim();
  const tail = (m ? m[2] : '').replace(/\s+/g, '');

  if (useFullStop) {
    if (!/\.$/.test(core)) core += '.';
  } else {
    core = core.replace(/\.+$/g, '').trim();
  }
  return tail ? `${core} ${tail}` : core;
}

function looksCutOff(text) {
  const last = text.split(/\s+/).pop().toLowerCase().replace(/[^a-z]/g, '');
  return DANGLING.has(last) || /[,\-]$/.test(text.trim());
}

function hindiCount(text) {
  return text.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter((w) => HINDI_WORDS.has(w)).length;
}

function languageOk(text, language, words) {
  const h = hindiCount(text);
  if (language === 'HINGLISH') return h >= Math.max(2, Math.floor(words * 0.18));
  return h <= 2;
}

function startsBanned(text) {
  const t = text.trim().toLowerCase();
  return BANNED_OPENINGS.some((b) => t.startsWith(b.toLowerCase()));
}

function buildPrompt(body, recent) {
  const language = body.language === 'HINGLISH' ? 'HINGLISH' : 'ENGLISH';
  const businessName = String(body.businessName || 'RAI HUT Dhaba').slice(0, 120);
  const category = String(body.category || 'PUNJABI DHABA, FAMILY HALL & MULTI-CUISINE IN GURDASPUR').slice(0, 200);
  const description = String(
    body.description ||
      '4.5-star rated Punjabi dhaba and family restaurant on Gurdaspur - Shri Hargobindpur - Tanda Rd, Kootan, Kunt, Punjab 143527 (₹200–400, open till 11 PM), with family hall and outdoor seating, serving Soya Chaap, Tandoori Chicken & Fish, Butter/Karahi/Desi Ghee Chicken, Mutton Rogan Josh, Paneer & Mushroom Tikka, Dal Makhani, Chinese Veg/Non-Veg, Noodles, Soups, Veg/Non-Veg Pizzas, Grilled Sandwiches, Pasta, Fries, Biryani, Naan/Kulcha, Shakes, Ice Cream & Garam Gulab Jamun.'
  ).slice(0, 600);
  const city = String(body.city || 'Gurdaspur, Punjab').slice(0, 120);

  const recentModels = recent.map((r) => r.model).filter(Boolean).slice(-6);
  const chips = chosenChips(body);
  const activeChip = chips[0] || null;
  const isDishChip = Boolean(activeChip && activeChip.strictRule);

  const length = chooseLength(recent, 1);
  const isShort = length.bucket === 'short';
  const isLong = length.bucket === 'long';

  const picked = !isDishChip && !isShort && chance(0.58) ? pickModel(recentModels) : null;
  const model = picked ? picked.name : null;

  const persona = isDishChip
    ? { id: `chip_${activeChip.id}`, cls: 'middle', text: pick(activeChip.personas) }
    : choosePersona(recent);

  const primaryTopic = activeChip
    ? { id: activeChip.id, text: activeChip.text, must: activeChip.must, forbid: activeChip.forbid || null }
    : chooseTopic(recent);
  const extraChips = [];

  let bonusTopic = null;
  let secondBonusTopic = null;
  if (length.lines >= 4 && (isLong || chance(0.65))) {
    const bonusPool = isDishChip ? SUPPORTING_TOPICS : ALL_TOPICS;
    const recentTopics = recent.map((r) => r.topic).filter(Boolean).slice(-12);
    const freshPool = bonusPool.filter((t) => t !== primaryTopic.id && !recentTopics.includes(t));
    const candidateKey = pick(freshPool.length ? freshPool : bonusPool.filter((t) => t !== primaryTopic.id));
    if (candidateKey && TOPICS[candidateKey]) bonusTopic = TOPICS[candidateKey];

    if (isLong) {
      const secondPool = SUPPORTING_TOPICS.filter(
        (t) => t !== primaryTopic.id && (!bonusTopic || t !== bonusTopic.id)
      );
      const secondKey = pick(secondPool);
      if (secondKey && TOPICS[secondKey]) secondBonusTopic = TOPICS[secondKey];
    }
  }

  const opener = isDishChip
    ? pick(activeChip.openers)
    : chooseFrom(OPENERS, 'opener', recent, 9);
  const middleFlow = isDishChip
    ? pick(activeChip.middleFlows)
    : chooseFrom(MIDDLE_FLOWS, 'mid', recent, 5);
  const ending = chooseFrom(ENDINGS, 'ending', recent, 5);

  const hasSpellingSlip = chance(0.10);
  const style = hasSpellingSlip
    ? 'casual WhatsApp typing with 1 or 2 natural human spelling slips (like real diners typing fast on phone)'
    : pick(WRITING_STYLES);
  const useFullStop = chance(0.80);
  const hinglishLevel = pick(HINGLISH_LEVELS);
  const buyerLine = isShort
    ? ''
    : isDishChip
      ? pick(activeChip.buyerLines) + ' '
      : length.lines >= 3 && chance(0.5)
        ? pick(BUYER_LINES) + ' '
        : '';

  const mentionName = length.lines >= 3 && chance(0.45);
  const mentionStaff = false;
  const useEmoji = chance(0.08);

  const includeSeo = length.lines >= 2;
  const seo = chooseKeyword(recent, isDishChip ? activeChip.seoKeywords : SEO_KEYWORDS);
  const kwPlacement = pick(KEYWORD_PLACEMENTS);

  const languageBlock =
    language === 'HINGLISH'
      ? `LANGUAGE: HINGLISH = Hindi sentences typed in Roman/English letters like a Gurdaspur / Punjab diner on WhatsApp. Level: ${hinglishLevel}. Hindi grammar (hai, tha, kiya, mila, nahi, bahut, aur, ke liye). Dish/menu/SEO words can stay in English. Never write a full English sentence. No Devanagari or Gurmukhi.`
      : `LANGUAGE: Simple natural Indian English. Do not use Hindi words.`;

  const examples = shuffle(EXAMPLES[language]).map((e) => `- ${e}`).join('\n');

  const punctuationRule = useFullStop
    ? `- FULL STOPS: End every sentence with a full stop (.) and end the review with a full stop (.). No exclamation marks or dashes.`
    : `- NO FULL STOPS: Do NOT use a full stop (.) anywhere. Use commas, "aur"/"and", or natural flow.`;

  const prompt = `${languageBlock}

You are ${persona.text}. ${buyerLine}You visited this ${SHOP_WORD} for ${isDishChip ? activeChip.text : PRODUCT_WORD} and are writing a Google Maps review.
Business: ${businessName} (${city}) | ${category}
About: ${description}

Tone samples (feel only, never copy words/structure):
${examples}

THIS REVIEW:
- TARGET LENGTH (CRITICAL — DO NOT IGNORE): ${length.rule} You MUST stay strictly within ${length.min} to ${length.max} words.
- Main topic: ${primaryTopic.text}.
${isDishChip ? `- STRICT MENU BOUNDARY: ${activeChip.strictRule}` : ''}
${bonusTopic ? `- Also weave in a natural mention of ${bonusTopic.text}.` : '- Keep it focused strictly on the main topic.'}
${secondBonusTopic ? `- Since this is a longer review, also naturally touch on ${secondBonusTopic.text}.` : ''}
- Style: ${style}.
- Opening: ${opener}.
${length.lines >= 4 ? `- Middle flow: ${middleFlow}.` : ''}
${length.lines >= 3 ? `- Ending: ${ending}.` : '- Stop immediately after the short point — no extra wrap-up sentence.'}
${includeSeo ? `- SEO KEYWORD (MANDATORY): Naturally include the phrase "${seo}" ${kwPlacement}.` : '- Keep it ultra-brief; no need to force a long keyword phrase.'}
${mentionName ? `- Mention "RAI HUT Dhaba" once naturally.` : '- Do not repeat the full dhaba name.'}
${model ? `- You may mention ${model}.` : ''}
${mentionStaff ? `- Mention "${OWNER_NAME}" once naturally.` : '- Do not name any person.'}
${useEmoji ? '- One emoji at the very end is allowed.' : '- No emojis.'}

RULES:
- ONE single paragraph. No line breaks, bullets, or title.
${punctuationRule}
- Never start with: ${BANNED_OPENINGS.join(', ')}.
- Sound like a real human diner praising from the heart, not an ad. No hashtags, slogans, keyword stuffing, or heavy marketing words.
- MENU ACCURACY: Only mention dishes actually on RAI HUT Dhaba's 8-page menu (Soya Chaap, Tandoori Chicken & Fish starters/fingers/chips, Butter/Karahi/Rara/Desi Ghee/Patiala Chicken, Mutton Rogan Josh/Keema Mutton, Paneer/Mushroom Tikka, Dal Makhani, Shahi/Lababdar/Dilruba Paneer, Malai Kofta, Chinese Veg/Non-Veg starters, Veg/Chicken Noodles & Soups, Regular/Family Veg & Non-Veg Pizzas, Grilled Sandwiches, Red/White Pasta, Fries, Chicken/Mutton/Veg Biryani with Gravy, Cheese/Keema Naan with Gravy, Kulcha, Makki Ki Roti, Raita, Salads, Shakes, Cold Coffee, Ice Cream/Kulfi and Garam Gulab Jamun).
- No fake facts: no other dhaba names, no exact rupee dish prices (like ₹280 or ₹460), no fake discount percentages.
- Complete thought only. Output ONLY the review text.`;

  return { prompt, length, persona, topic: primaryTopic, extraChips, opener, middleFlow, ending, seo, model, language, useFullStop };
}

async function callGemini(apiKey, payload, signal) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal,
    }
  );
  const data = await res.json();
  return { res, data };
}

async function attempt(apiKey, body, recent, signal, strict = true) {
  const built = buildPrompt(body, recent);
  const { prompt, length, persona, topic, extraChips, opener, middleFlow, ending, seo, model, language, useFullStop } = built;

  const payload = {
    contents: [{ role: 'user', parts: [{ text: `Write the review for ${body.businessName || 'RAI HUT Dhaba'} now.` }] }],
    systemInstruction: { parts: [{ text: prompt }] },
    generationConfig: {
      temperature: 1.0,
      topP: 0.95,
      maxOutputTokens: MAX_OUTPUT_TOKENS,
    },
  };

  try {
    const { res, data } = await callGemini(apiKey, payload, signal);
    if (!res.ok) return { ok: false, error: data?.error?.message || 'Gemini API request failed.' };

    const candidate = data.candidates?.[0];
    const parts = candidate?.content?.parts || [];
    const raw = parts.filter((p) => !p.thought).map((p) => p.text || '').join('');
    const usage = data.usageMetadata;

    if (!raw.trim()) return { ok: false, error: 'Empty response from Gemini.' };
    if (candidate?.finishReason === 'MAX_TOKENS') return { ok: false, error: 'Response was cut off.' };

    let review = scrubRobotic(raw);
    review = fixCutOff(cleanReview(review, useFullStop));
    if (looksCutOff(review)) return { ok: false, error: 'Review ended mid-sentence.' };

    const stillOk = (t) => topic.must.test(t) && extraChips.every((c) => c.must.test(t));

    let words = countWords(review);
    if (words > length.max + 4) {
      review = trimToLimit(review, length.max + 2, stillOk);
      words = countWords(review);
    }

    review = finalizeReview(review, useFullStop);
    words = countWords(review);

    const maxPad = length.bucket === 'short' ? (strict ? 3 : 6) : (strict ? 7 : 14);
    const minFactor = length.bucket === 'long' ? (strict ? 0.82 : 0.72) : (strict ? 0.78 : 0.68);
    const maxAllowed = length.max + maxPad;
    const minAllowed = Math.max(7, Math.floor(length.min * minFactor));

    if (words > maxAllowed) return { ok: false, error: 'Review too long for target length.' };
    if (words < minAllowed) return { ok: false, error: 'Review too short for target length.' };
    if (/[\u0900-\u097F\u0A00-\u0A7F]/.test(review)) return { ok: false, error: 'Non-Latin script used.' };
    if (AI_PHRASES.test(review)) return { ok: false, error: 'Robotic phrase used.' };
    if (startsBanned(review)) return { ok: false, error: 'Banned opening used.' };
    if (!languageOk(review, language, words)) return { ok: false, error: 'Wrong language style.' };
    if (!topic.must.test(review)) return { ok: false, error: 'Review missed the selected topic.' };
    if (topic.forbid && topic.forbid.test(review)) return { ok: false, error: 'Review mentioned an unrelated dish.' };
    if (extraChips.some((c) => !c.must.test(review))) return { ok: false, error: 'Review missed a selected keyword.' };

    const recentOpenings = recent.map((r) => r.open).filter(Boolean);
    if (tooSimilar(review, recentOpenings)) return { ok: false, error: 'Too similar to an earlier review.' };

    return {
      ok: true,
      review,
      usage,
      meta: {
        lines: length.lines,
        bucket: length.bucket,
        voice: persona.id,
        cls: persona.cls,
        topic: topic.id,
        opener,
        mid: middleFlow,
        ending,
        seo,
        model: model || null,
        open: openingOf(review),
      },
    };
  } catch (e) {
    return {
      ok: false,
      error: e?.name === 'AbortError' ? 'Request timed out.' : e?.message || 'Request failed.',
    };
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API Key not configured.' }, { status: 500 });
    }
    if (rateLimited(request)) {
      return NextResponse.json({ error: 'Too many requests. Please wait a minute.' }, { status: 429 });
    }

    const recent = (Array.isArray(body.recentLengths) ? body.recentLengths : [])
      .filter((r) => r && typeof r === 'object')
      .slice(-RECENT_WINDOW);

    let lastError = 'Failed to generate review draft.';

    for (let round = 0; round < MAX_ROUNDS; round++) {
      const strict = round === 0;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), CALL_TIMEOUT_MS);

      const result = await attempt(apiKey, body, recent, controller.signal, strict);
      clearTimeout(timer);

      if (result.ok) {
        remember(result.review);
        SERVER_KWS.push(result.meta.seo);
        while (SERVER_KWS.length > SEO_KEYWORDS.length) SERVER_KWS.shift();
        SERVER_LENGTHS.push({ lines: result.meta.lines, bucket: result.meta.bucket });
        while (SERVER_LENGTHS.length > RECENT_WINDOW) SERVER_LENGTHS.shift();

        if (result.usage) {
          console.log(
            `[API Cost] ${MODEL} | In: ${result.usage.promptTokenCount} | Out: ${result.usage.candidatesTokenCount} | Total: ${result.usage.totalTokenCount}`
          );
        }
        return NextResponse.json({ review: result.review, meta: result.meta });
      }
      lastError = result.error;
    }

    throw new Error(lastError);
  } catch (error) {
    console.error('API Review Generation Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate review draft.' },
      { status: 500 }
    );
  }
}
