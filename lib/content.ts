export const contact = {
  dm: "https://ig.me/m/corlane.store",
  instagram: "https://instagram.com/corlane.store",
};

export const services = [
  { title: "Online stores", text: "A full catalogue with a page for every product, so buyers browse on their own and arrive ready to order." },
  { title: "Watch and jewelry showcases", text: "A refined collection site where each piece gets room, detail and a direct enquiry button." },
  { title: "Business websites", text: "Clear pages that explain what you do, show your work and turn visitors into messages." },
  { title: "Your own admin panel", text: "Add pieces, change prices and update stock yourself, without calling a developer." },
  { title: "Languages and currencies", text: "Let buyers read and compare prices the way they are used to." },
];

export const comparison = [
  ["Sending the same photos and prices again and again", "One link shows your whole collection"],
  ["Buyers wait for your reply to learn anything", "Every product has its own page with the details"],
  ["Older pieces get buried in your feed", "Your full stock stays organised and easy to browse"],
];

export const steps = [
  { title: "Send us a message", text: "Tell us what you sell and share your page." },
  { title: "See a free demo", text: "We build a preview with your own products. Don’t want it? We delete it." },
  { title: "Agree the price", text: "You get one fixed quote and a delivery date before paid work starts." },
  { title: "Launch", text: "We put your site on your domain and show you how to run it." },
];

export const faqs = [
  { q: "Is the demo really free?", a: "Yes. You only pay if you decide to go ahead." },
  { q: "How much does a website cost?", a: "It depends on your catalogue and features. You get a fixed quote before any paid work." },
  { q: "I already sell through Instagram. Why a website?", a: "Keep Instagram for attention. The website holds your whole collection, so you stop resending photos and prices." },
  { q: "Can I update it myself?", a: "Yes. Stores include an admin panel for products, prices and stock." },
];

export type Review = { name: string; business: string; project: string; quote: string };

// Add real client reviews here. The reviews section appears automatically.
export const reviews: Review[] = [];
