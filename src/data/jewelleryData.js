// Data store for Dhandhal Jewellers products and collections
// No prices are included as per traditional boutique enquiry model

export const JEWELLERY_PRODUCTS = [
  // --- MEN'S JEWELLERY ---
  {
    id: "m-1",
    name: "Royal Rajasthani Solid Gold Kada",
    category: "mens",
    subcategory: "Bracelets & Kada",
    metal: "gold",
    tag: "Men's Jewellery",
    image: "/src/assets/images/men/mens_hero.jpg",
    shortDescription: "Heavy handcrafted 22k gold Kada featuring intricate Royal Rajasthani peacock carving.",
    description: "Passed down through generations of craft, this solid gold Kada represents power, honor, and traditional Rajasthani heritage. Hand-carved with traditional peacock motifs by our master craftsmen with over 40 years of experience.",
    features: ["22K Pure Gold Finish", "Traditional Hand Carving", "Sturdy Screw Lock System", "Authentic Rajasthani Design"]
  },
  {
    id: "m-2",
    name: "Imperial Kundan Gold Signet Ring",
    category: "mens",
    subcategory: "Rings",
    metal: "gold",
    tag: "Men's Jewellery",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Regal men's signet ring with hand-set Kundan stone and antique gold filigree.",
    description: "Designed for modern royalty who appreciate traditional aesthetics. This heavy gold signet ring features subtle ruby accents surrounding an uncut Kundan center stone.",
    features: ["Handcrafted Filigree", "Kundan & Ruby Accents", "Comfort Fit Band", "Custom Sizing Available"]
  },
  {
    id: "m-3",
    name: "Heavy Hand-Linked Solid Gold Chain",
    category: "mens",
    subcategory: "Chains",
    metal: "gold",
    tag: "Men's Jewellery",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Traditional handmade interlocking gold chain with a brushed antique sheen.",
    description: "Each link of this heavy chain is individually forged and hand-interlocked by senior goldsmiths. Built for durability and timeless elegance.",
    features: ["Solid 22K Gold Construction", "Hand-Forged Links", "Classic Rajasthani S-Hook Clasp", "Smooth Velvet Finish"]
  },
  {
    id: "m-4",
    name: "Traditional Rajasthani Silver Royal Kada",
    category: "mens",
    subcategory: "Bracelets & Kada",
    metal: "silver",
    tag: "Men's Jewellery",
    image: "https://images.unsplash.com/photo-1611591475285-a36adaf961e0?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Authentic heavy chandi (silver) Kada with embossed tribal warrior motifs.",
    description: "Crafted from 925 Sterling Silver, this men's Kada showcases deep oxidation detailing and hand-stamped Rajasthani motifs. Durable, dignified, and rooted in Desi culture.",
    features: ["Pure 925 Sterling Silver", "Antiqued Oxidation Finish", "Solid Heavy Density", "Hand-Stamped Motifs"]
  },
  {
    id: "m-5",
    name: "Antique Silver Men's Imperial Chain",
    category: "mens",
    subcategory: "Chains",
    metal: "silver",
    tag: "Men's Jewellery",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Bold oxidized silver link chain designed with traditional Marwari pattern.",
    description: "A robust silver chain featuring thick Marwari weave pattern. Finished with hand-polished highlights against deep shadow grooves.",
    features: ["Heavy Sterling Silver", "Oxidized Marwari Weave", "Secure Lobster Hook", "40-Year Legacy Design"]
  },
  {
    id: "m-6",
    name: "Royal Emerald Gold Navratna Ring",
    category: "mens",
    subcategory: "Rings",
    metal: "gold",
    tag: "Men's Jewellery",
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Subtle square profile gold ring studded with handpicked emerald gem.",
    description: "Combines traditional astrological significance with sophisticated Rajasthani styling. Hand-carved gold shoulders hold a vibrant natural emerald.",
    features: ["Handcrafted Gold Setting", "Natural Gemstone", "Ergonomic Square Band", "Bespoke Engraving Ready"]
  },

  // --- WOMEN'S JEWELLERY ---
  {
    id: "w-1",
    name: "Traditional Rajasthani Kundan Aad Haar",
    category: "womens",
    subcategory: "Haar",
    metal: "gold",
    tag: "Women's Jewellery",
    image: "/src/assets/images/hero/hero_background.jpg",
    shortDescription: "Heritage Rajwadi bridal Aad necklace studded with ruby, emerald & pearl clusters.",
    description: "The pride of Rajasthani bridal heritage. This broad choker Aad features authentic Meenakari enamel work on the reverse side and hand-strung freshwater seed pearls along the fringe.",
    features: ["Handmade Kundan Work", "Reversible Meenakari Enamel", "Freshwater Seed Pearls", "Adjustable Silk Dori Thread"]
  },
  {
    id: "w-2",
    name: "Antique Rajasthani Silver Ghungroo Payal",
    category: "womens",
    subcategory: "Payal",
    metal: "silver",
    tag: "Women's Jewellery",
    image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Heavy handcrafted silver anklets adorned with melodious ghungroo bell clusters.",
    description: "An essential component of traditional Rajasthani attire. These solid silver Payal produce a soft, melodic chime with every step. Intricately carved with traditional floral chain links.",
    features: ["Pure Sterling Silver", "Hand-Riveted Ghungroo Bells", "Traditional S-Hook Lock", "Oxidized Heritage Texture"]
  },
  {
    id: "w-3",
    name: "Royal Kundan & Black Bead Mangal Sutra",
    category: "womens",
    subcategory: "Mangal Sutra",
    metal: "gold",
    tag: "Women's Jewellery",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Timeless 22k gold Mangal Sutra with a central Kundan lotus pendant.",
    description: "Symbolizing love and marital bliss, this piece combines sacred black crystal beads with an opulent hand-carved Kundan lotus pendant.",
    features: ["22K Pure Gold Pendant", "High-Lustre Black Beads", "Hand-set Polki Accents", "Custom Length Options"]
  },
  {
    id: "w-4",
    name: "Handcrafted Gold Bajuban (Armlet)",
    category: "womens",
    subcategory: "Bajuban",
    metal: "gold",
    tag: "Women's Jewellery",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Traditional Rajasthani upper-arm ornament with gold filigree and tassel ties.",
    description: "A signature Rajasthani piece worn for royal celebrations and weddings. Crafted with flexible articulated gold panels and soft woven silk cords.",
    features: ["Articulated Gold Panels", "Traditional Red & Gold Tassels", "Fine Meenakari Backing", "Comfort Fit Lining"]
  },
  {
    id: "w-5",
    name: "Bridal Gold Hathpan (Hathphool)",
    category: "womens",
    subcategory: "Hathpan",
    metal: "gold",
    tag: "Women's Jewellery",
    image: "https://images.unsplash.com/photo-1611591475285-a36adaf961e0?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Five-ring gold hand harness with connected pearl chains and central motif.",
    description: "Drapes gracefully across the back of the hand. Connects an intricate floral ring to an ornate wrist cuff using fine pearl and gold strand chains.",
    features: ["Full Hand Coverage", "Hand-Knotted Pearl Strands", "Adjustable Finger Rings", "Royal Rajputi Motif"]
  },
  {
    id: "w-6",
    name: "Classic Polki Diamond & Ruby Ring",
    category: "womens",
    subcategory: "Rings",
    metal: "gold",
    tag: "Women's Jewellery",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Statement cocktail ring with uncut Polki diamonds and ruby halo.",
    description: "An eye-catching statement piece crafted in warm yellow gold. Features an uncut center Polki diamond surrounded by a sunburst of natural pigeon-blood rubies.",
    features: ["Natural Polki Diamonds", "Deep Red Ruby Halo", "Traditional Foil Setting", "Statement Size Ring"]
  },
  {
    id: "w-7",
    name: "Antique Silver Tribal Hasli Necklace",
    category: "womens",
    subcategory: "Haar",
    metal: "silver",
    tag: "Women's Jewellery",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Solid silver torque choker with hand-engraved Marwari patterns.",
    description: "A traditional rigid neck ornament (Hasli) crafted in pure silver. Stamped with antique geometric patterns inspired by vintage Rajasthani folk art.",
    features: ["Solid 925 Silver", "Engraved Tribal Motifs", "Hinged Back Closure", "Rustic Vintage Patina"]
  },
  {
    id: "w-8",
    name: "Delicate Gold Pearl Choker Chain",
    category: "womens",
    subcategory: "Chains",
    metal: "gold",
    tag: "Women's Jewellery",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Lightweight 22k gold chain interwoven with natural sea pearls.",
    description: "Designed for modern celebrations where light comfort meets classic beauty. Alternates twisted gold beads with lustrous sea pearls.",
    features: ["Lightweight 22K Gold", "Natural Sea Pearls", "Adjustable Extender Chain", "Everyday Royalty"]
  },
  {
    id: "w-9",
    name: "Antique Silver Hathphool Ring Harness",
    category: "womens",
    subcategory: "Hathpan",
    metal: "silver",
    tag: "Women's Jewellery",
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80",
    shortDescription: "Oxidized silver hand harness featuring filigree lotus medallions.",
    description: "Embodying classic Marwari craftsmanship. Delicate silver chains link three ring bands to a wide engraved cuff across the hand.",
    features: ["925 Sterling Silver", "Oxidized Vintage Finish", "Intricate Lotus Medallions", "Handmade in Rajasthan"]
  }
];

export const BUSINESS_INFO = {
  name: "Dhandhal Jewellers",
  tagline: "Traditional Rajasthani Craftsmanship, Handcrafted With Heritage",
  shortStory: "Specialists in traditional Rajasthani Desi jewellery, handcrafted with generations of experience and timeless craftsmanship.",
  experienceYears: "40+",
  phone: "+91 8955507213",
  whatsapp: "+91 8955507213",
  email: "info@dhandhaljewellers.com",
  address: "Main Sarafa Bazaar, Traditional Jewellery Market, Rajasthan, India",
  openingHours: "Mon - Sat: 10:30 AM - 8:30 PM | Sun: By Appointment",
  whatsappDefaultMessage: "Hello Dhandhal Jewellers, I am interested in your traditional handmade jewellery. Please share more details."
};
