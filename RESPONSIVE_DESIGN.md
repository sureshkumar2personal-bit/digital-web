# Responsive Design Guide

## Breakpoint Strategy

This project uses a **mobile-first** responsive approach with three standardized breakpoints:

| Breakpoint | Range | Target Devices |
|------------|-------|----------------|
| Mobile | 0px - 480px | Small phones |
| Intermediate | 481px - 767px | Large phones, small tablets |
| Tablet/Desktop | 768px+ | Tablets, desktops |

## CSS Media Query Pattern

```css
/* Base styles (mobile first) */
.component {
  /* Mobile styles */
}

/* Intermediate tablets/large phones */
@media (min-width: 481px) and (max-width: 767px) {
  .component {
    /* Adjustments for medium screens */
  }
}

/* Full tablet and desktop */
@media (min-width: 768px) {
  .component {
    /* Desktop enhancements */
  }
}
```

## Applied Responsiveness

### Layout Components

**App.css - Navigation**
- Mobile: Bottom tab bar (56px height, 9px labels)
- Desktop: Left sidebar (240px width, horizontal labels)
- Smooth transitions between breakpoints

### Screen Components

**HomeScreen**
- Avatar: 50px (mobile) → 60px (default) → 80px (tablet)
- Quick actions: 1 column (mobile) → 2 columns (tablet+)
- Typography scales: 20px → 22px → 26px for title

**PoojaRoomScreen**
- Deity cards: 2-column grid responsive
- Item cards: 3-column (desktop) → 2-column (tablet) → 2/1 column (mobile)
- Touch-friendly tap targets preserved

**StoreScreen**
- Product grid: 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop)
- Card padding adjusts: 12px → 16px → 20px

**FestivalScreen**
- Cards stack vertically on mobile with full-width buttons
- "Do This Pooja" button becomes full-width on mobile
- Font sizes scale appropriately

**PilgrimageScreen**
- Milestone dots spacing adjusts
- Progress bar remains consistent
- Destination cards scale padding

**ProfileScreen**
- Avatar: 70px (mobile) → 80px (default) → 100px (desktop)
- Stats: Smaller numbers on mobile
- Menu items: Compact touch targets on mobile

### Component Cards

**KarmaBar**
- Progress bar height: 8px (mobile) → 10px (desktop)
- Text sizes scale down on mobile

**StreakTracker**
- Day circles: 22px (mobile) → 28px (default) → 32px (desktop)
- Horizontal scrolling enabled on mobile
- Stats adapt to available space

**MiniGame**
- Button becomes full-width on mobile
- Layout switches from horizontal to vertical

## Mobile Optimization

### Touch Targets
- All buttons minimum 44×44px touch area
- Proper spacing between interactive elements
- Clear focus states for accessibility

### Performance
- 3D avatar only renders on demand
- SVG fallbacks for offline/poor connections
- Efficient re-renders with proper state management

### Viewport
```html
<meta name="viewport"
  content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
```
- Prevents unwanted zoom
- Consistent rendering across devices

### Typography
- Root font-size: 16px (desktop), 14px (mobile <480px)
- System font stack for native feel
- Line-height optimized for readability

## Testing Checklist

- [x] Mobile (320px - 480px)
- [x] Intermediate (481px - 767px)
- [x] Tablet (768px - 1024px)
- [x] Desktop (1024px+)
- [x] Landscape orientation
- [x] Touch interactions
- [x] Keyboard navigation
- [x] Screen reader compatibility

## Usage Guidelines

### Adding New Components

1. **Start mobile-first** - write base styles for smallest screen
2. **Add intermediate breakpoint** if layout changes between mobile and desktop
3. **Enhance for desktop** - add richer layouts, hover states
4. **Test at each breakpoint** - use browser DevTools device mode

### Recommended Breakpoints

```css
/* Small phones */
@media (max-width: 480px) { }

/* Large phones / small tablets */
@media (min-width: 481px) and (max-width: 767px) { }

/* Tablets and desktops */
@media (min-width: 768px) { }
```

### Spacing Scale

Use consistent spacing values:
- Mobile: 8px, 12px, 16px, 20px, 24px
- Tablet: +4px increments
- Desktop: +8px increments

## Known Issues

- Some components still use `justify-content: space-between` with `gap` causing uneven spacing
- Horizontal scroll prevention via `overflow-x: hidden` on body
