# Dhandhal Jewellers — Traditional Rajasthani Desi & Handmade Jewellery Website

A complete, modern, premium, and responsive frontend web application built for **Dhandhal Jewellers** — a family-owned traditional jewellery business with over 40 years of craftsmanship in Rajasthani Desi gold and silver jewellery.

---

## 🌟 Features & Highlights

- **Heritage Aesthetics**: Deep Royal Maroon (`#3B0A12`) & Antique Gold (`#D4AF37`) palette with warm ivory typography (`Cinzel` & `Cormorant Garamond`).
- **Rajasthani Emblem Logo**: Custom SVG emblem combining royal Jharokha arch and gold filigree.
- **Home / About Page**:
  - High-impact Hero section with 40+ Years heritage badge and CTAs.
  - Interactive 40+ Years Experience statistics bar.
  - "About Dhandhal Jewellers" family story section with real artisan workshop visuals.
  - "Our Craft. Our Heritage." 4-pillar craftsmanship cards.
  - Featured Men's & Women's category cards with direct gallery links.
  - "Why Choose Us" trust grid.
- **Gallery Page (`/gallery`)**:
  - Filter by `All`, `Men's Jewellery`, `Women's Jewellery`, `Gold`, `Silver`.
  - Search bar for quick filtering (e.g., Payal, Kada, Haar, Mangalsutra, Ring).
  - Dedicated **Men's Jewellery Section** (Kada, Chains, Rings, Gold & Silver items).
  - Dedicated **Women's Jewellery Section** (Payal, Haar, Mangal Sutra, Bajuban, Hathpan, Rings, Gold & Silver items).
  - **Interactive Lightbox Modal**: High-res product details, craft highlights, and instant WhatsApp enquiry trigger.
- **Contact Us Page (`/contact`)**:
  - Full shop contact directory (Address, Phone, WhatsApp, Email, Timings).
  - Interactive Frontend Enquiry Form (Name, Phone, Email, Category Interest, Message).
  - Embedded Google Maps location placeholder frame.
- **WhatsApp Integration**: Floating action widget & product enquiry triggers pre-populated with enquiry text.

---

## 🚀 How to Run the Project in VS Code

### Prerequisites
- Install [Node.js](https://nodejs.org/) (Version 18 or above recommended).
- Install [VS Code](https://code.visualstudio.com/).

### Step 1: Open Project in VS Code
1. Launch VS Code.
2. Go to **File > Open Folder...** and select `d:\shop web frontend`.
3. Open the built-in terminal using `Ctrl + ~` (or **Terminal > New Terminal**).

### Step 2: Install Dependencies
Run the following command in the terminal to install all required packages:

```bash
npm install
```

### Step 3: Start Development Server
Run the dev server command:

```bash
npm run dev
```

Click on the local URL output in the terminal (typically `http://localhost:5173`) to view the live website in your browser.

---

## 📁 Folder Structure

```
shop-web-frontend/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── hero/            # Hero background images
│   │       ├── heritage/        # Artisan craftsman & heritage visuals
│   │       ├── men/             # Men's jewellery collection imagery
│   │       └── women/           # Women's jewellery collection imagery
│   ├── components/
│   │   ├── Logo.jsx             # Rajasthani Jharokha emblem logo component
│   │   ├── Navbar.jsx           # Sticky luxury navigation header
│   │   ├── Footer.jsx           # Royal brand footer
│   │   ├── DecorativePattern.jsx# Rajasthani divider motifs & patterns
│   │   ├── JewelleryCard.jsx    # Interactive item showcase card
│   │   ├── LightboxModal.jsx    # Product zoom & enquiry modal
│   │   └── ContactForm.jsx      # Direct enquiry form with WhatsApp integration
│   ├── pages/
│   │   ├── Home.jsx             # Heritage hero, story, craftsmanship & CTAs
│   │   ├── About.jsx            # Deep family history & values page
│   │   ├── Gallery.jsx          # Filterable Men's & Women's jewellery gallery
│   │   └── Contact.jsx          # Contact details, map, & enquiry form
│   ├── data/
│   │   └── jewelleryData.js     # Products dataset & business contact details
│   ├── App.jsx                  # Main router setup & layout
│   ├── main.jsx                 # Vite application entry point
│   └── index.css                # Custom theme variables & Tailwind setup
├── index.html                   # HTML template & Google Fonts imports
├── vite.config.js               # Vite & Tailwind configuration
├── package.json                 # Project dependencies & scripts
└── README.md                    # Project documentation
```

---

## 🖼️ Replacing Placeholder Images with Actual Photographs

When you are ready to add your shop's actual product and shop photos:

1. Copy your image files into `src/assets/images/`.
2. Open `src/data/jewelleryData.js`.
3. Update the `image` field for any product:

```javascript
image: "/src/assets/images/men/my_gold_kada.jpg"
```

4. To update shop contact numbers or address, edit `BUSINESS_INFO` in `src/data/jewelleryData.js`.

---

## 📜 Copyright & License

© 2026 Dhandhal Jewellers. All Rights Reserved. Traditional Rajasthani Craftsmanship passed down through generations.
