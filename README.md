# Hair by Vishwa Unisex Salon — Luxury Atelier Website

An award-winning, bespoke digital experience developed for **Hair by Vishwa Unisex Salon** (Bilaspur, Chhattisgarh). 

Engineered with **pure HTML5, CSS3, and Vanilla JavaScript** — zero frameworks, zero heavy libraries, ultra-fast performance, and fully responsive across all device viewports.

---

## 1. Verified Business Profile

- **Official Name:** Hair by Vishwa Unisex Salon (Vishwa Atelier)
- **Positioning:** Luxury Unisex Salon, Hair Couture & Beauty Studio
- **Address:** 3A Commercial Complex, Old High Court Road, Opposite South Cafe / in front of Shop No. 08, Near Gandhi Chowk, Bilaspur, Chhattisgarh – 495001, India
- **Contact Number:** `+91 70477 12554`
- **WhatsApp Concierge:** `+91 70477 12554` (Configured: `917047712554`)
- **Hours:** Wednesday – Monday (10:00 AM – 9:00 PM)
- **Weekly Off:** Tuesday (Closed for clinical sterilization & maintenance)
- **Verified Rating:** 4.9 / 5.0 (Google Maps Verified)
- **Distinctive Hallmark:** Hospital-grade UV-C sterilization of all shears, tools, and combs prior to every individual appointment.
- **Google Maps Listing:** [Hair by Vishwa on Google Maps](https://www.google.com/maps/place/Hair+by+Vishwa+Unisex+salon/@22.0783686,82.165363,1017m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a280bc49ab1183d:0x78dd1f09dca89290!8m2!3d22.0783686!4d82.165363!16s%2Fg%2F11nvvkvpjb)

---

## 2. Visual Design System (Extending the Reference)

The design translates the soft blush-pink and rose-pink luxury aesthetic of the reference into a complete digital experience:

| Design Token | Value | Description |
|---|---|---|
| **Primary Accent** | `#d84770` | Rose Pink Accent for primary buttons, active tabs, and highlights |
| **Dark Rose Hover** | `#c23860` | Deeper shade for high-contrast hover feedback |
| **Blush Surface** | `#fbeaf0` / `#fff7f9` | Gentle rose tint for secondary backgrounds and icon badges |
| **Ambient Canvas** | `#fde8f0` | Outer ambient blush canvas with radial gradients |
| **Primary Typography** | `#1c1917` | Deep obsidian graphite for headings and contrast |
| **Muted Typography** | `#645f66` | Refined zinc/mauve grey for high readability |
| **Hero Glassmorphic** | `rgba(20, 20, 26, 0.58)` | Translucent frosted glassmorphism with `backdrop-filter: blur(20px)` |
| **Headings Font** | `Playfair Display` | High-fashion editorial serif with timeless grace |
| **Body & UI Font** | `Plus Jakarta Sans` | Modern geometric sans-serif optimized for legibility |

---

## 3. Complete Website Architecture (13 Sections)

1. **Premium Navigation Header:** Sticky frosted glass header, brand monogram, navigation links, quick call (`tel:`), WhatsApp shortcut, and primary `Book Appointment` CTA button.
2. **Hero Section:** Full-width photographic salon interior, centered glassmorphic card with trust badges (4.9 Rating, 5,000+ Happy Guests, Bilaspur Location), and an organic curved bottom boundary matching the reference image.
3. **Why Choose Us:** 4 floating feature cards (Premium Branded Care, UV-C Sterilization, On-Time Service, Bespoke Consultations) with hover lifts and rose circular badges.
4. **About Our Salon:** Asymmetrical split composition with a 3-photo collage, floating experience badge (`10+ Years of Artistry`), brand story, statistical proof points, and call-to-action.
5. **Our Premium Services:** Filterable tabs (`All`, `Hair Couture`, `Hair Spa`, `Skin & Facials`, `Men's Grooming`, `Bridal & Glam`, `Nail Spa`) with pricing starting points and direct `Book Now` integration that cascades into the booking form.
6. **Signature Experiences:** Editorial breakdown of four signature sensory rituals (Follicle Diagnostic, French Balayage, Royal Hot Towel Shave, UV-C Hygiene).
7. **Masonry Gallery:** Asymmetric responsive grid with mixed aspect-ratio transformations, salon interiors, and an interactive full-screen Vanilla JS Lightbox with keyboard `Esc` support.
8. **Curated Packages & Pricing:** Transparent package cards including the popular *Hair Rebirth Luxe* combo and *Gentleman's Royal* grooming ritual.
9. **Testimonials:** Verified 4.9-star client reviews highlighting the hospital-grade sterilization and balayage artistry.
10. **WhatsApp Appointment Booking Form (No API):** 
    - Full Name, 10-digit Phone validation
    - Dynamic cascading Service Category & Treatment selectors
    - Optional Preferred Stylist selector
    - Date picker locking past dates and alerting on **Tuesdays (Weekly Off)**
    - Dynamic time slot generator respecting operating hours (10:00 AM – 9:00 PM) and disabling elapsed hours for today
    - Formats and generates a personalized, encoded WhatsApp message opening `https://wa.me/917047712554`
11. **Frequently Asked Questions (FAQ):** Smooth vanilla JS accordion addressing walk-ins, Tuesday closure, UV-C sanitation, and brand partnerships.
12. **Location & Contact:** Complete address, direct phone & WhatsApp links, operating hours table, "Get Directions" button to Google Maps, and an embedded interactive Google Map.
13. **Luxury Footer & Floating Quick Action:** Monogram branding, navigation tree, service directory, hours summary, copyright, and persistent floating WhatsApp quick booking button.

---

## 4. WhatsApp Click-to-Chat Protocol (Zero API Required)

The reservation system runs completely client-side with no third-party APIs, backends, or subscription fees.

### Configuration Object in `js/script.js`:
```javascript
const SALON_CONFIG = {
  salonName: "Hair by Vishwa Unisex Salon",
  whatsappNumber: "917047712554",
  displayPhone: "+91 70477 12554",
  address: "3A Commercial Complex, Old High Court Road, Bilaspur, Chhattisgarh - 495001",
  openingHour: 10,
  closingHour: 21,
  weeklyOffDay: 2, // Tuesday
  weeklyOffName: "Tuesday"
};
```

### Auto-Generated WhatsApp Message Structure:
```text
Hello Hair by Vishwa Unisex Salon Team!

I would like to book a luxury salon appointment.

APPOINTMENT DETAILS
• Guest Name: [Client Name]
• Contact Number: [10-Digit Mobile]

SERVICE SELECTION
• Category: [Service Category]
• Selected Treatment: [Specific Service]
• Preferred Stylist: [Selected Stylist]

SCHEDULE PREFERENCE
• Date: [Formatted Date]
• Preferred Time: [Selected Slot]

ADDITIONAL NOTES:
[Client Notes or "No specific requests provided."]

Please let me know if this slot is available and confirm the consultation details.

Thank you!
```

---

## 5. How to Run Locally

You can run this project with any local HTTP server:

```powershell
# Using Python built-in HTTP server:
python -m http.server 8000

# Open in browser:
http://localhost:8000
```
Or open `index.html` directly in any modern web browser.

---

## 6. Performance & Quality Benchmarks

- **Dependencies:** 0 (Pure HTML5, CSS3, Vanilla JS)
- **Typography:** Google Fonts (`Playfair Display` + `Plus Jakarta Sans`) with `preconnect`
- **Images:** Locally hosted, optimized with `loading="lazy"`, responsive aspect ratios, and zero external layout shifts
- **Accessibility:** Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), ARIA attributes, keyboard-navigable lightbox and accordion, contrast ratios compliant with WCAG AA.
- **Local SEO:** Comprehensive `BeautySalon` Schema.org JSON-LD structured data with geo coordinates (`22.0783686, 82.165363`) and opening hours.
