/* =====================================================================
   ROOT LAYOUT — RAI HUT Dhaba (Gurdaspur, Punjab)
   Punjabi Dhaba · Family Hall · Outdoor Seating · Open till 11 PM
   ===================================================================== */

export const metadata = {
  title: "RAI HUT Dhaba | AI Review Generator",
  description:
    "Share your experience with RAI HUT Dhaba on Gurdaspur - Shri Hargobindpur - Tanda Rd, Kootan, Kunt, Punjab 143527 — Tandoori Chicken, Fish Specials, Butter & Karahi Chicken, Mutton, Soya Chaap, Paneer & Dal, Chinese, Noodles, Soups, Pizzas, Grilled Sandwiches, Biryani, Naan/Kulcha, Shakes and Garam Gulab Jamun.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          backgroundColor: "#871019",
        }}
      >
        {children}
      </body>
    </html>
  );
}
