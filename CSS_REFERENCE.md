# CSS Link States Reference

## Location: `/src/App.css` (Lines 52-78)

The following CSS rules implement all required anchor link states:

```css
/* ===== ANCHOR LINK STATES ===== */

a:link {
  color: #0066cc;
  text-decoration: none;
  transition: all 0.3s ease-in-out;
}

a:visited {
  color: #663399;
  text-decoration: none;
}

a:hover {
  color: #0052a3;
  text-decoration: underline;
  font-weight: 500;
  transition: all 0.3s ease-in-out;
}

a:active {
  color: #004080;
  text-decoration: underline;
  font-weight: 600;
}
```

## Link States Color Reference

| State | Color | Hex Code | Effect |
|-------|-------|----------|--------|
| **a:link** | Blue | #0066cc | UnvisitedDefault state |
| **a:visited** | Purple | #663399 | After clicking (browser memory) |
| **a:hover** | Dark Blue | #0052a3 | Mouse over (underline + weight) |
| **a:active** | Darkest Blue | #004080 | While clicking (underline + bold) |

## Where to Test Link States

### Option 1: Contact Form (Connect.jsx)
- Navigate to the "Connect" page
- Find the "Contact Information" section
- Test the **email** link: `contact@sarc.in`
- Test the **phone** link: `+91 98765 43210`

### Option 2: Social Media Links (Connect.jsx)
- Navigate to the "Connect" page
- Find the "Follow Us" section
- Hover over and click the social media links:
  - 📷 Instagram
  - 👥 Facebook
  - 🎥 YouTube
  - 💼 LinkedIn

**Testing Steps:**
1. **Link state** - Links appear in blue (#0066cc)
2. **Visited state** - After clicking, links turn purple (#663399)
3. **Hover state** - Mouse over to see dark blue + underline
4. **Active state** - While clicking, links become darkest blue + bold underline

## Additional Link Styling

### Navbar Links (Navbar.jsx)
- Inherits from global link states
- Additional hover effect: underline animation below text
- Color: White (#fff) on navbar background
- Uses dark theme with hover emphasis

### Info Card Links (Connect.jsx)
- Email/Phone links follow global link states
- Enhanced with border-bottom on hover
- Smooth transitions for better UX

## Typography Reference

Located in `/src/App.css` (Lines 19-50)

```css
h1 {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-size: 2.5rem;
  font-weight: 700;
}

h2 {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-size: 2rem;
  font-weight: 700;
}

h3 {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-size: 1.5rem;
  font-weight: 600;
}

p {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 1rem;
}
```

## Responsive Typography

The typography scales responsively:

- **Desktop (>768px)**: Full sizes as defined
- **Tablet (≤768px)**: 20% reduction
- **Mobile (≤480px)**: 30% reduction

This ensures readability across all device sizes while maintaining visual hierarchy.

## CSS Features Summary

✅ All 4 anchor link states defined
✅ Smooth transitions on state changes
✅ Typography system with hierarchy
✅ Responsive scaling
✅ Consistent color scheme
✅ Accessibility considerations (text-decoration on hover/active)
✅ Global styles applied to all pages

---

**Note**: These link states are visible throughout the application, but are most prominently shown on the Connect.jsx page where social media links are displayed.
