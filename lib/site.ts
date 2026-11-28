export const contact = {
  number: "918015337404",
  phone: "+91 80153 37404",
  email: "elitexmedia.offl@gmail.com",
  socials: [
    ["Instagram", "https://www.instagram.com/elitexmedia.offl/"],
    ["Facebook", "https://www.facebook.com/profile.php?id=61590552353168"],
    ["X", "https://x.com/elitexmediaoffl"],
    ["Threads", "https://www.threads.com/@elitexmedia.offl"],
  ],
} as const;

export const general = "Hi EliteX Media! I'm interested in your creative and digital marketing services. I'd love to discuss how you can help my brand.";
export const custom = "Hi EliteX Media! I have a custom creative requirement outside your monthly packages. I'd like to discuss my requirements and get a quotation.";
export const whatsapp = (message: string) => `https://wa.me/${contact.number}?text=${encodeURIComponent(message)}`;
export const inr = (value: number) => `₹${new Intl.NumberFormat("en-IN").format(value)}`;

export const services = [
  { name: "Branding", description: "Build a distinctive identity.", items: ["Logo & Visual Identity", "Colour Palette", "Typography", "Brand Strategy", "Brand Guidelines", "Brand Collateral"] },
  { name: "Content", description: "Create visuals that communicate your story.", items: ["Social Media Creatives", "Reels & Short-Form Videos", "Product Photography", "Promotional Videos", "Motion Graphics", "Campaign Creatives"] },
  { name: "Digital", description: "Build a consistent digital presence.", items: ["Social Media Management", "Digital Marketing", "Performance Marketing", "Lead Generation", "Campaign Strategy", "Analytics & Optimization"] },
  { name: "Advertising", description: "Reach relevant audiences with strategic campaigns.", items: ["Meta Advertising", "Google Advertising", "Creative Campaigns", "Promotional Campaigns", "Audience Targeting", "Conversion Optimization"] },
];

type Plan = { name: string; tier: string; price: number; posters: string; reels: number; description: string; details: string[] };
export const plans: Plan[] = [
  { name: "Starter", tier: "Foundation", price: 20000, posters: "5 social media posters", reels: 8, description: "A clean and professional foundation for your brand.", details: ["Brand-aligned colour palette", "Typography suggestion"] },
  { name: "Standard", tier: "Consistency", price: 30000, posters: "10 social media posters", reels: 15, description: "Built for consistency, visibility and brand clarity.", details: ["Low frequency Meta Ads", "Brand promotion across social platforms", "Refined colour palette", "Brand-aligned typography system"] },
  { name: "Premium Branding Suite", tier: "Authority", price: 50000, posters: "15 premium social media posters", reels: 20, description: "A complete branding solution built for authority and scalability.", details: ["Medium frequency Meta Ads", "Premium brand promotion across platforms", "Complete brand identity system", "Full brand style guide (logo, colours, fonts, spacing)", "Strategy consultation", "Report based on audience engagement"] },
  { name: "EliteX Suite", tier: "Elite", price: 60000, posters: "20 elite social media posters", reels: 25, description: "Our most exclusive, all-in-one branding and creative solution.", details: ["High frequency Meta Ads", "Elite brand promotion across platforms", "Complete visual identity system", "Advanced brand style guide (colour, typography, hierarchy)", "Brand strategy sessions", "Advanced analytics reporting"] },
];
export const planMessage = (plan: Plan) => `Hi EliteX Media! I'm interested in the ${plan.name} package priced at ${inr(plan.price)}/month. I'd like to discuss the package and get started.`;

export const differentiators = [
  ["Strategic Creativity", "Creative decisions backed by strategy."],
  ["Premium Visuals", "Design that communicates quality."],
  ["Brand Consistency", "A coherent identity across touchpoints."],
  ["Content That Performs", "Content designed with engagement and conversion in mind."],
  ["Data-Driven Growth", "Marketing decisions informed by performance."],
  ["One Creative Partner", "Branding, content and marketing under one roof."],
];

export const processSteps = [
  ["Discover", "Understand your business, audience and goals."],
  ["Strategize", "Develop the creative and marketing direction."],
  ["Create", "Design, produce and refine the required assets."],
  ["Launch", "Deploy campaigns and content across relevant platforms."],
  ["Optimize", "Analyse performance and improve continuously."],
];

type Client = { name: string; logoSrc: string; approved: boolean };
const clients: Client[] = [];
export const approvedClients = clients.filter(({ approved, name, logoSrc }) => approved && name && logoSrc);
export const previewClients = process.env.NODE_ENV === "development" && process.env.ELITEX_CLIENT_PREVIEW !== "false";
export const navigation = [["About", "#about"], ["Services", "#services"], ["Plans", "#plans"], ...(approvedClients.length || previewClients ? [["Clients", "#clients"]] : []), ["Contact", "#contact"]];
