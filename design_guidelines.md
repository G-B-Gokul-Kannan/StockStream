# Real-Time Stock Ticker - Design Guidelines

## Design Approach

**Selected Approach:** Financial Dashboard System (Reference-based)
**References:** Bloomberg Terminal, Robinhood, Yahoo Finance, Trading View

**Justification:** This is a utility-focused, information-dense application where data clarity, real-time updates, and user efficiency are paramount. The design draws from established financial platforms that balance data density with modern aesthetics.

**Core Principles:**
- Data-first hierarchy with instant comprehension
- Subtle animations that enhance without distracting from market data
- Professional aesthetic that builds trust and credibility
- Dark mode optimized for extended viewing sessions

---

## Color Palette

**Dark Mode Primary (Default):**
- Background Base: 222 14% 8%
- Surface: 222 14% 12%
- Surface Elevated: 222 14% 16%
- Border: 222 14% 20%

**Light Mode (Secondary):**
- Background Base: 0 0% 98%
- Surface: 0 0% 100%
- Surface Elevated: 0 0% 96%
- Border: 220 13% 90%

**Semantic Colors:**
- Gain/Positive: 142 76% 36% (bright green)
- Loss/Negative: 0 84% 60% (vibrant red)
- Neutral/Unchanged: 215 16% 47% (muted blue-gray)

**Text Colors:**
- Primary Text (Dark): 0 0% 98%
- Secondary Text (Dark): 215 16% 65%
- Primary Text (Light): 222 14% 12%
- Secondary Text (Light): 215 16% 45%

**Accent Colors:**
- Interactive Blue: 217 91% 60%
- Chart Gradient Start: 217 91% 60%
- Chart Gradient End: 142 76% 36%

---

## Typography

**Font Stack:**
- Primary: 'Inter' (via Google Fonts)
- Monospace: 'JetBrains Mono' for prices and numerical data

**Type Scale:**
- Hero Numbers (prices): text-3xl to text-5xl, font-semibold
- Stock Symbols: text-lg, font-bold, tracking-tight
- Company Names: text-base, font-medium
- Percentage Changes: text-sm, font-semibold
- Secondary Info: text-xs, font-normal
- Timestamps: text-xs, font-mono

**Numerical Formatting:**
- All prices use monospace font for alignment
- Always show 2 decimal places for consistency
- Use tabular numbers (font-variant-numeric: tabular-nums)

---

## Layout System

**Spacing Primitives:**
Core units: 2, 4, 8, 12, 16 (as in p-2, m-4, gap-8, space-y-12, py-16)

**Grid System:**
- Main Dashboard: 12-column grid with gap-4 to gap-6
- Stock Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)

**Container Widths:**
- Maximum content width: max-w-7xl (1280px)
- Dashboard padding: px-4 md:px-6 lg:px-8
- Card internal padding: p-4 to p-6

**Vertical Rhythm:**
- Section spacing: space-y-6 to space-y-8
- Card spacing: gap-4 within cards, gap-6 between card groups
- Ticker tape height: h-14 to h-16

---

## Component Library

**Header/Navigation:**
- Fixed top bar with glassmorphism effect (backdrop-blur-md, bg-opacity-90)
- Logo on left, search bar center, theme toggle and user menu on right
- Height: h-16, border-b with subtle border color
- Shadow: shadow-sm for depth

**Ticker Tape (Horizontal Scrolling):**
- Infinite horizontal scroll with seamless loop
- Individual stock items with symbol, price, and change percentage
- Height: h-14, dark background with border-y
- Animation: smooth continuous scroll, pause on hover
- Items separated by subtle dividers

**Stock Cards:**
- Elevated surface with rounded corners (rounded-xl)
- Subtle border and shadow (border, shadow-sm)
- Hover state: slight scale transform and enhanced shadow
- Internal sections: header (symbol/name), price display, mini chart, stats grid

**Price Display Component:**
- Large monospace price with color-coded background glow
- Animated number transitions (CountUp animation)
- Small arrow indicator (↑ ↓) with matching color
- Percentage change badge with rounded-full, colored background

**Sparkline Charts:**
- SVG-based mini charts showing 24hr movement
- Gradient fill from accent to transparent
- Stroke color matches gain/loss state
- Height: h-16 to h-20, responsive width
- Smooth path transitions on data updates

**Search Component:**
- Prominent search bar with icon prefix
- Autocomplete dropdown with glassmorphism
- Recent searches and trending stocks sections
- Keyboard navigation support

**Data Grid (Statistics):**
- 2-column grid for key metrics (Volume, Market Cap, etc.)
- Label in secondary text, value in primary text
- Compact spacing: gap-2 to gap-3

**Loading Skeletons:**
- Shimmer animation (animate-pulse)
- Match exact dimensions of target components
- Subtle gradient for shimmer effect

**Buttons:**
- Primary: bg-blue-600, hover:bg-blue-700, rounded-lg, px-4 py-2
- Secondary: border variant with hover state
- Icon buttons: rounded-full, p-2, hover:bg-surface

---

## Animations

**Number Transitions:**
- Use CountUp.js or similar for smooth price changes
- Duration: 600-800ms
- Easing: ease-out

**Color Transitions:**
- Quick flash animation on price change (200ms)
- Fade to gain/loss color over 400ms
- Returns to neutral after 2 seconds

**Chart Updates:**
- Smooth path morphing for sparklines (300ms)
- Gradient shift animation (200ms)

**Card Entrance:**
- Staggered fade-in with slide-up (50ms delay between cards)
- Initial load: 400ms duration per card
- Easing: cubic-bezier(0.4, 0, 0.2, 1)

**Ticker Scroll:**
- Continuous transform: translateX animation
- Speed: 50-80px per second
- Seamless loop with duplicated content

**Micro-interactions:**
- Button hover: scale(1.02), 150ms
- Card hover: translateY(-2px) + shadow enhancement, 200ms
- Search focus: ring animation, 200ms

**Performance Notes:**
- Use transform and opacity for animations (GPU accelerated)
- Avoid animating width, height, or margin
- Limit concurrent animations to 20-30 elements
- Use will-change sparingly and only during active animations

---

## Images

**No hero images** - This is a data-focused dashboard application where screen real estate is dedicated to live market data and analytics rather than promotional imagery.