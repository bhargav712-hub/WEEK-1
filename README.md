# Prodesk IT - Digital Agency Landing Page

## Project Overview

A professional, fully responsive landing page for **Prodesk IT**, a fictional digital marketing agency. Built with **raw CSS, HTML5, and vanilla JavaScript** to demonstrate mastery of modern web design and responsive layouts.

**Status:** ✅ **Level 2 Complete** - Intermediate Requirement (All Level 1 + Level 2 features implemented)

---

## Features Implemented

### Level 1 (Beginner) - All Complete ✅

- [x] **Responsive Navbar**: Logo on left, navigation links on right
  - Desktop view: All links visible horizontally
  - Mobile view (<768px): Hamburger menu with dropdown navigation
- [x] **Hero Section**: Eye-catching headline, sub-headline, and CTA button
- [x] **Services Section**: 3-column grid layout showcasing SEO, Web Development, and Marketing
- [x] **Footer**: Copyright text and social media icons (Facebook, Instagram, LinkedIn)
- [x] **Raw CSS Only**: Built with Flexbox and Grid (no Bootstrap or Tailwind)

### Level 2 (Intermediate) - All Complete ✅

- [x] **Dark Mode Toggle**: Button in navbar to switch between light and dark themes
  - Default: Dark mode on page load
  - Smooth transitions between modes
  - Entire site color scheme updates dynamically
- [x] **Micro-Interactions**:
  - Buttons: Change color and scale (1.05x) on hover with shadow effect
  - Service cards: Lift up (-10px transform) on hover with enhanced shadow
  - Nav links: Color transition on hover
  - Social icons: Scale and color transition on hover
- [x] **Sticky Navbar**: Navbar remains fixed at top while scrolling

---

## Responsive Breakpoints

The website is fully optimized for all device sizes:

| Device Type       | Breakpoint     | Details                                            |
| ----------------- | -------------- | -------------------------------------------------- |
| **Desktop**       | 1024px+        | Full navbar with all links visible                 |
| **Tablet**        | 768px - 1023px | Hamburger menu activated, optimized section sizing |
| **Mobile Large**  | 480px - 767px  | Adjusted button sizes, single-column layouts       |
| **Mobile Medium** | 360px - 479px  | Compact spacing, optimized typography              |
| **Mobile Small**  | < 360px        | Minimal padding, flexible layouts                  |

---

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, Media Queries, Transitions, Transforms
- **JavaScript**: Vanilla JS (DOM manipulation, event listeners)
- **Icons**: Font Awesome + Custom SVG (hamburger menu from assets)

---

## File Structure

```
OWN-DEV/
├── index.html          # Main HTML file with semantic structure
├── style.css           # Complete styling with responsive design
├── script.js           # JavaScript for dark mode and mobile menu
├── README.md           # Project documentation (this file)
├── Prompts.md          # AI prompts used during development
└── assets/
    ├── prodesk.png     # Company logo
    └── image.png       # Hamburger menu icon
```

---

## Key Design Decisions

### 1. **Dark Mode as Default**

- Users see dark mode on first visit for modern aesthetic
- Button labeled "Light Mode" indicates current state
- Smooth CSS transitions between themes (0.3s ease)

### 2. **Sticky Navigation**

- `position: sticky; top: 0; z-index: 1000;` keeps navbar accessible while scrolling
- Shadow provides visual separation from content

### 3. **Mobile-First Responsive Approach**

- Hamburger menu uses custom SVG image from assets
- Dropdown positioned absolutely below navbar
- All sections scale and reposition for smaller screens

### 4. **Section Sizing**

- All content sections (About, Services, Contact) have `min-height: 70vh`
- Centered flexbox layout for visual impact
- Consistent padding and typography across sections

### 5. **Micro-Interactions**

- Hardware-accelerated transforms (`transform: translateY()`) for smooth 60fps performance
- `will-change: transform, box-shadow;` on service cards for optimization
- Box-shadow elevation for depth perception

---

## Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers (Chrome, Safari, Firefox on iOS/Android)

---

## How to Use

### 1. **Local Setup**

```bash
# Clone the repository
git clone https://github.com/yourusername/prodesk-it.git

# Navigate to the project
cd OWN-DEV

# Open in browser
open index.html
# or
start index.html (Windows)
```

### 2. **Testing Responsiveness**

- **Desktop**: Open in full browser window (1024px+)
- **Tablet**: Resize to 768px - 1023px
- **Mobile**: Resize to < 768px or use Chrome DevTools device emulation

### 3. **Dark Mode**

- Click "Light Mode" button (top navbar, right side)
- Entire site toggles to light theme
- Click again to return to dark mode

### 4. **Mobile Navigation**

- On screens < 768px, navigation links hide by default
- Click hamburger icon (☰) to show dropdown menu
- Click any link to navigate and auto-close menu

---

## Performance & Accessibility

- **Semantic HTML**: Proper heading hierarchy, nav/header/footer tags
- **Accessibility**:
  - `aria-label` on buttons for screen readers
  - `aria-expanded` on hamburger menu state
  - Proper color contrast ratios in both light and dark modes
  - Keyboard accessible navigation
- **CSS Optimization**:
  - Minimal selectors
  - CSS Grid and Flexbox for layout efficiency
  - No unnecessary animations or transitions

---

## Future Enhancements (Level 3)

For advanced level, consider:

- Tailwind CSS integration
- Google Lighthouse 100/100 scores
- Glassmorphism effects with `backdrop-filter`
- Form validation on contact section
- Email integration
- Analytics tracking

---

## Learning Outcomes

This project demonstrates:
✅ HTML5 semantic structure  
✅ Advanced CSS layouts (Flexbox, Grid)  
✅ Responsive design across all devices  
✅ CSS transitions and transforms  
✅ Vanilla JavaScript DOM manipulation  
✅ Dark mode implementation  
✅ Mobile-first responsive thinking  
✅ Professional UI/UX micro-interactions

---

## Credits

- **Company Name**: Prodesk IT (Fictional)
- **Design**: Custom responsive design
- **Icons**: Font Awesome + Custom SVG
- **Developed**: Week 1 Internship Challenge

---

## License

This project is open source and available for educational purposes.

---

## Contact & Support

For questions or issues, please refer to the `Prompts.md` file for development questions used during creation.

---

**Last Updated**: April 10, 2026  
**Status**: ✅ Level 2 Complete & Submission Ready

## VERCEL app link:  
https://week-1-brown.vercel.app/
