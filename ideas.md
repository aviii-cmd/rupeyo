# Rupeyo Design Brainstorm

## Design Approach 1: Neo-Brutalist Gaming (Probability: 0.08)

**Design Movement:** Neo-brutalism with gaming aesthetics—raw, bold typography paired with high-contrast colors and geometric shapes. Think indie game UI meets financial dashboard.

**Core Principles:**
- Unpolished authenticity: Thick borders, chunky text, intentional "rough" edges
- High contrast hierarchy: Bold yellows/oranges against deep purples/blacks
- Modular card system: Each scenario is a distinct "level card" with clear boundaries
- Playful irreverence: Emojis are large and prominent, text is conversational

**Color Philosophy:**
- Primary: Deep purple (#2D1B4E) for backgrounds—mysterious, game-like
- Accent: Bright yellow (#FFD700) for CTAs and highlights—energy and urgency
- Secondary: Neon orange (#FF6B35) for warnings/risky choices
- Neutral: Off-white (#F5F1E8) for text on dark backgrounds
- Rationale: High contrast creates visual tension that mirrors financial decision-making; purple feels premium yet playful

**Layout Paradigm:**
- Asymmetric card-based layout with diagonal cuts and overlapping elements
- Progress bar positioned as a "level indicator" on the side
- Scenario cards stack vertically with staggered alignment (not centered)
- Balance display as a large, prominent "score counter" at top

**Signature Elements:**
1. Thick, chunky borders on all interactive elements (4-6px)
2. Large, playful emojis (80-120px) as visual anchors for each scenario
3. Geometric dividers (diagonal lines, triangles) separating sections

**Interaction Philosophy:**
- Buttons have strong press-down effects (scale + shadow shift)
- Choices slide in from sides when scenario loads
- Balance updates with a "pop" animation and color flash
- Feedback messages appear with a shake/bounce effect

**Animation:**
- Scenario transitions: Slide up with fade-in (300ms)
- Button hover: Scale 1.05 + shadow intensify
- Balance change: Number animates from old to new value (500ms) with color pulse
- Choice feedback: Slide in from bottom with bounce (400ms)

**Typography System:**
- Display: "Bebas Neue" or "Rubik Bold" for headers and emojis (game-like, bold)
- Body: "Poppins Regular" for scenario text (friendly, readable)
- Accent: "Courier New" or monospace for balance display (technical, game-like)
- Hierarchy: Headers 2.5rem, body 1rem, small text 0.875rem

---

## Design Approach 2: Minimalist Fintech (Probability: 0.07)

**Design Movement:** Clean fintech design inspired by apps like Revolut and Wise—minimal, modern, accessible.

**Core Principles:**
- Simplicity first: One element per interaction, nothing decorative
- Soft gradients: Subtle color transitions instead of harsh contrasts
- Spacious layout: Generous whitespace around content
- Accessibility-focused: High readability, clear visual hierarchy

**Color Philosophy:**
- Primary: Teal (#0D9488) for main actions—trust, growth, forward momentum
- Background: Soft white (#FAFAF9) with subtle gray accents
- Secondary: Soft blue (#3B82F6) for secondary actions
- Accent: Warm coral (#F97316) for warnings/risky choices
- Rationale: Fintech palette conveys reliability while coral adds urgency without aggression

**Layout Paradigm:**
- Centered, card-based layout with consistent 16px padding
- Scenario card takes full width with soft shadow
- Progress indicator is a thin, elegant line at the top
- Balance displayed in a small, refined badge

**Signature Elements:**
1. Soft rounded corners (12-16px) on all elements
2. Subtle gradient backgrounds (light to lighter)
3. Minimalist icons (outline style) paired with text

**Interaction Philosophy:**
- Smooth transitions on all interactions (200ms ease-out)
- Buttons have subtle hover state (slight color shift, no scale)
- Feedback appears inline, replacing the scenario text
- Balance updates with a gentle number transition

**Animation:**
- Scenario fade-in (200ms)
- Button hover: Slight background color shift (no scale)
- Balance change: Smooth number animation (400ms) with brief color highlight
- Feedback: Fade in below scenario (300ms)

**Typography System:**
- Display: "Sora" or "DM Sans" for headers (modern, clean)
- Body: "Inter" for all body text (neutral, readable)
- Accent: "Mono" for balance display (technical but refined)
- Hierarchy: Headers 1.75rem, body 1rem, small text 0.875rem

---

## Design Approach 3: Playful Retro Gaming (Probability: 0.06)

**Design Movement:** 90s/2000s gaming nostalgia with modern polish—pixel art vibes, bright neons, playful typography.

**Core Principles:**
- Retro-futurism: Neon colors, pixel-inspired shapes, bold gradients
- Playful energy: Everything feels fun, not serious
- Nostalgic references: Game-like UI elements (health bars, level counters, achievement badges)
- Vibrant palette: Neons and brights dominate

**Color Philosophy:**
- Primary: Hot pink (#FF1493) for primary actions—energy, excitement
- Secondary: Cyan (#00FFFF) for accents and highlights
- Background: Deep navy (#0A0E27) for contrast
- Tertiary: Lime green (#32FF00) for success/positive feedback
- Rationale: Neon palette evokes arcade games; high contrast is eye-catching and fun

**Layout Paradigm:**
- Diagonal and skewed elements (CSS skew transforms)
- Scenario cards have neon borders with glowing effects
- Progress bar styled as a "health bar" with neon outline
- Balance displayed as a large "SCORE" counter with retro font

**Signature Elements:**
1. Neon glowing borders (using box-shadow) on cards and buttons
2. Pixel-style emojis or custom pixel art for scenarios
3. Retro fonts (VT323, Press Start 2P) for headers
4. Animated background pattern (moving lines or grid)

**Interaction Philosophy:**
- Buttons have neon glow on hover
- Choices appear with a "laser" effect (line animation)
- Balance updates with a "score pop" effect (large, bold number)
- Feedback appears with a "power-up" animation

**Animation:**
- Scenario transitions: Slide in with neon glow fade-in (400ms)
- Button hover: Neon glow intensifies, slight scale (1.02)
- Balance change: Large number pop with scale animation (500ms)
- Feedback: Slide up with glow effect (350ms)
- Background: Subtle moving grid or lines (continuous, slow)

**Typography System:**
- Display: "VT323" or "Press Start 2P" for headers (retro pixel font)
- Body: "Poppins" for scenario text (readable despite retro theme)
- Accent: "Courier New" monospace for balance/score display
- Hierarchy: Headers 2rem, body 1rem, small text 0.875rem

---

## Selected Approach: Neo-Brutalist Gaming

**Why this approach?**

The **Neo-Brutalist Gaming** design best captures the essence of Rupeyo as a financial simulation game. It's bold, playful, and doesn't feel like a "school website"—it feels like an indie game. The high contrast and chunky typography create visual excitement, while the playful emojis and geometric shapes make financial decisions feel like game choices rather than boring lessons. The thick borders and asymmetric layout give it personality and authenticity that resonates with teens.

This approach balances fun with clarity—the high contrast ensures readability on mobile, and the modular card system makes each scenario feel like a distinct "level" to conquer.

---

## Design System Details

**Colors:**
- Background: #2D1B4E (Deep Purple)
- Accent Primary: #FFD700 (Bright Yellow)
- Accent Secondary: #FF6B35 (Neon Orange)
- Text: #F5F1E8 (Off-White)
- Success: #00D084 (Emerald Green)
- Danger: #FF6B35 (Neon Orange)

**Typography:**
- Headers: Bebas Neue (bold, chunky)
- Body: Poppins (friendly, readable)
- Monospace: Courier New (balance display)

**Spacing & Borders:**
- Border width: 4-6px
- Border radius: 0-4px (minimal rounding for brutalist feel)
- Padding: 20-24px on cards
- Gap between elements: 16-20px

**Animations:**
- Transition speed: 300-500ms
- Easing: ease-out (snappy feel)
- Effects: scale, slide, fade, bounce

