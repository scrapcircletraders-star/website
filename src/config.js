// ============================================================
//  Fixed website text. Rates and contact details are NOT here:
//  they come from the Neon database and are edited at /admin.
// ============================================================

export const business = {
  name: 'Scrap Circle',
  tagline: 'Sell Scrap Online!',
  steps: ['Book', 'We Pick Up', 'You Get Paid on the Spot'],
  cities: ['Bengaluru'],
  stats: { rating: '4.8', customers: '10,000+', pickups: '25,000+', kgRecycled: '500 Tonnes+' },
  year: new Date().getFullYear(),
};

// Used until the database answers (or if it can't be reached).
export const defaultContact = {
  phone: '9738776573',
  whatsapp: '9738776573',
  email: 'scrapcircletraders@gmail.com',
  address: '',
  supportHours: '9 AM - 7 PM, Monday to Sunday',
};

// Icons the admin can pick for an item.
export const ICONS = [
  '📰', '📚', '📄', '📦', '🗞️', '📒', '🛍️', '🧴', '🍾', '🪣', '🥤', '🧃',
  '🔩', '⚙️', '🔧', '🍳', '🥫', '🔌', '🔔', '🪙', '🧲', '⛓️', '🚲', '🏍️',
  '🚗', '🛞', '🖥️', '💻', '🔋', '📱', '⌨️', '🖨️', '📺', '📷', '🎧', '💡',
  '❄️', '🧊', '🧺', '🌀', '🔥', '🪑', '🛏️', '🚪', '👕', '👟', '🍶', '♻️',
];

export const testimonials = [
  { name: 'Customer Name', text: 'Pickup was on time and the team was very polite. I got the exact price shown on the website. Very smooth!' },
  { name: 'Customer Name', text: 'Digital weighing and instant UPI payment. Much better than calling a local kabadiwala.' },
  { name: 'Customer Name', text: 'We use them for our office every month. Proper bill and fair rates. Highly recommended.' },
  { name: 'Customer Name', text: 'Cleared my whole store room in one visit, including an old fridge. Great service.' },
];

export const blogPosts = [
  { slug: 'sort-scrap-at-home', title: 'How to Sort Scrap at Home for the Best Price', date: '2027-01-01', excerpt: 'Keep paper, plastic and metal apart and you can earn more on every pickup. Here is a simple way to do it.' },
  { slug: 'e-waste-guide', title: 'What to Do With Old Electronics', date: '2026-12-15', excerpt: 'Old phones, chargers and laptops contain valuable metals. Learn how to recycle them safely.' },
  { slug: 'why-recycle', title: 'Why Recycling Your Scrap Matters', date: '2026-12-01', excerpt: 'Every kilo recycled saves energy, water and landfill space. Small actions add up.' },
];
