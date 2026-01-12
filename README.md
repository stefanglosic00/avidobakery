# Brutărie Artizanală - Romanian Bakery Website

A beautiful, responsive one-page website for an artisan bakery, completely in Romanian language.

## 🍞 About the Project

This is a complete React.js website for a traditional Romanian bakery, featuring:

- **Full-screen hero section** with bakery imagery
- **Introduction section** about the bakery's tradition and quality
- **Menu section** with Romanian bakery products (pâine, prăjituri, torturi)
- **Gallery section** showcasing bakery products and process
- **Contact section** with location, hours, and contact form
- **Responsive design** that works on all devices
- **Romanian language** content throughout

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone this repository or download the files
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
# or
yarn install
```

### Running the Development Server

```bash
npm start
# or
yarn start
```

This will start the development server at `http://localhost:3000`

### Building for Production

```bash
npm run build
# or
yarn build
```

## 📁 Project Structure

```
brutarie-artizanala/
├── public/                  # Static files
│   ├── index.html           # Main HTML file (Romanian language)
│   └── assets/              # Images and other assets
├── src/
│   ├── components/           # React components
│   │   ├── HeroSection.jsx   # Full-screen hero with Romanian content
│   │   ├── IntroductionSection.jsx # About the bakery
│   │   ├── MenuSection.jsx   # Bakery products menu
│   │   ├── GallerySection.jsx # Image gallery
│   │   ├── ContactSection.jsx # Contact information
│   │   ├── Navigation.jsx   # Navigation bar
│   │   └── *.css            # Component-specific styles
│   ├── App.js               # Main application component
│   ├── App.css              # Global styles (bakery theme)
│   └── index.js             # React entry point
├── package.json             # Project configuration
└── README.md                # This file
```

## 🎨 Design Features

### Color Palette (Bakery Theme)
- **Primary**: Golden brown (#D2B48C) - warm and inviting
- **Secondary**: Cream (#FFF8DC) - clean and fresh
- **Accent**: Deep red (#8B0000) - traditional and elegant
- **Text**: Dark brown (#5D4037) - natural and organic

### Typography
- **Headings**: Playfair Display (elegant, traditional)
- **Body**: Open Sans (clean, readable)
- **Full Romanian character support**: ă, â, î, ș, ț

### Responsive Design
- Mobile-first approach
- Smooth scrolling navigation
- Adaptive layouts for all screen sizes

## 📝 Content Highlights (Romanian)

### Key Sections
1. **Hero**: "Brutărie Artizanală" with "Calitate modernă, inspirată din tradiție"
2. **Despre Noi**: Story about the bakery's tradition and quality ingredients
3. **Meniu**: Complete menu with categories:
   - Pâine (Bread)
   - Prăjituri (Pastries)
   - Torturi (Cakes)
4. **Galerie**: Visual showcase of bakery products and process
5. **Contact**: Full contact information with Romanian address format

### Sample Menu Items
- Pâine Albă: 12 RON/kg
- Cozonac: 45 RON/kg
- Tort Amandina: 120 RON
- Cornulețe: 5 RON/buc

## 🛠️ Customization

### Changing Content
All Romanian text content is located in the component files:
- `HeroSection.jsx` - Hero section text
- `IntroductionSection.jsx` - About us content
- `MenuSection.jsx` - Menu items and descriptions
- `ContactSection.jsx` - Contact information

### Changing Images
Update the image URLs in:
- `HeroSection.css` - Hero background image
- `IntroductionSection.jsx` - About us image
- `GallerySection.jsx` - Gallery images

### Changing Colors
Modify the CSS variables in `App.css`:
```css
:root {
  --primary-color: #D2B48C; /* Golden brown */
  --secondary-color: #FFF8DC; /* Cream */
  --accent-color: #8B0000; /* Deep red */
  --text-color: #5D4037; /* Dark brown */
  --background-color: #F5F5DC; /* Soft beige */
}
```

## 📱 Responsive Features

- Navigation bar adapts to mobile screens
- Menu grid changes from multi-column to single column
- Gallery layout adjusts for smaller screens
- Contact form stacks vertically on mobile

## 🌐 Deployment

This project can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## 📝 License

MIT License - feel free to use and modify for your bakery business!

---

**Brutărie Artizanală** - Traditie si Calitate de peste 50 de ani! 🥖🍰