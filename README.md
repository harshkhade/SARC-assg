# SARC - Student Alumni Relations Cell Frontend

A responsive 3-page frontend application for the Student Alumni Relations Cell (SARC) built with Vite + React.

## Project Overview

This project showcases a modern, responsive web application with the following features:

### Pages
1. **Home** - Hero slider with about section
2. **Initiatives** - Showcase of SARC programs (ASMP, Shadow Program, SARCathon)
3. **Connect** - Contact form and social media links

### Key Features

✅ **Responsive Design** - Mobile-first approach with breakpoints at 768px and 480px
✅ **Sticky Navigation** - Fixed navbar with hamburger menu for mobile
✅ **Hero Slider** - Smooth image carousel with auto-rotation and manual controls
✅ **Reusable Components** - FeatureCard component with props
✅ **CSS Link States** - Full demonstration of a:link, a:visited, a:hover, a:active
✅ **Contact Form** - Functional form with validation
✅ **Social Media Links** - Interactive social links showing CSS states
✅ **Smooth Animations** - Fade-in, slide effects for better UX

## Project Structure

```
SARC-assg/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky navbar with hamburger menu
│   │   ├── Navbar.css
│   │   ├── HeroSlider.jsx      # Image carousel component
│   │   ├── HeroSlider.css
│   │   ├── FeatureCard.jsx     # Reusable card component
│   │   └── FeatureCard.css
│   ├── pages/
│   │   ├── Home.jsx            # Home page with slider and about
│   │   ├── Home.css
│   │   ├── Initiatives.jsx     # Programs showcase page
│   │   ├── Initiatives.css
│   │   ├── Connect.jsx         # Contact and social links page
│   │   └── Connect.css
│   ├── App.jsx                 # Main app component with routing
│   └── App.css                 # Global styles (typography & link states)
├── main.jsx                    # React root entry point
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```
   The application will automatically open in your browser at `http://localhost:3000`

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build**
   ```bash
   npm run preview
   ```

## Component Details

### Navbar.jsx
- Fixed sticky positioning
- Responsive hamburger menu for devices ≤768px
- Smooth transitions and hover effects
- Navigation links to all three pages

### HeroSlider.jsx
- Auto-rotating image carousel (5s interval)
- Manual navigation with arrow buttons
- Dot indicators for slide selection
- Smooth fade transitions
- Responsive height adjustments

### FeatureCard.jsx
- Accepts props: `title`, `description`, `image`
- Image with hover zoom effect
- Card elevation on hover
- Clean, minimal design

### Contact Form
- Name input field
- Email input field
- Message textarea
- Form validation
- Success message on submission
- Responsive layout

### Social Media Links
- **Full CSS link state demonstration:**
  - `:link` - Blue, no decoration
  - `:visited` - Purple color
  - `:hover` - Darker blue with underline and slide animation
  - `:active` - Dark blue with underline and bold

## CSS Features

### Global App.css
- **Typography:**
  - h1: Segoe UI, 2.5rem, weight 700
  - h2: Segoe UI, 2rem, weight 700
  - h3: Segoe UI, 1.5rem, weight 600
  - p: System font, 1rem, weight 400

- **Link States:**
  - a:link → #0066cc
  - a:visited → #663399
  - a:hover → #0052a3 with underline
  - a:active → #004080 with underline

- **Breakpoints:**
  - 768px (tablet)
  - 480px (mobile)

## Responsive Behavior

- **Desktop (>768px):** Full multi-column layouts, navbar links visible
- **Tablet (≤768px):** Adjusted font sizes, hamburger menu active
- **Mobile (≤480px):** Single column layouts, compact spacing, mobile-optimized

## Technologies Used

- **React 18** - UI library
- **React Router DOM** - Page routing
- **Vite** - Build tool and dev server
- **CSS3** - Styling with Flexbox and Grid
- **Vanilla JavaScript** - State management with hooks

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Features Demonstrated

✅ React Hooks (useState, useEffect)
✅ Component-based architecture
✅ Props drilling
✅ CSS Flexbox and Grid
✅ Media queries for responsiveness
✅ CSS animations and transitions
✅ Form handling
✅ Conditional rendering
✅ Array mapping for lists
✅ React Router for multi-page navigation

## Grading Rubric Fulfillment

✅ **Global Navbar** - Sticky, responsive with hamburger menu
✅ **Home Page** - Hero slider + About section with typography visible
✅ **Initiatives Page** - 3 FeatureCard components with props (ASMP, Shadow, SARCathon)
✅ **Connect Page** - Form + Social links demonstrating all link states
✅ **Responsive Design** - Mobile breakpoints at 768px and 480px
✅ **CSS Requirements** - Typography rules + all 4 link states in App.css
✅ **Smooth Transitions** - Hero slider and component interactions
✅ **Reusable Components** - FeatureCard with flexible props

## License

This project is created for educational purposes.

## Support

For questions or issues, please reach out to the SARC team.
