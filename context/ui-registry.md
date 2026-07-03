# UI Registry

Living document. Updated after every component is built. Read this before building any new component — match existing patterns exactly before inventing new ones.

---

## How to Use

Before building any component:

1. Check if a similar component already exists here
2. If yes — match its exact classes
3. If no — build it following ui-rules.md and ui-tokens.md, then add it here

After building any component — update this file with the component name, file path, and exact classes used.

---

## Components

### Navbar
**File:** `components/layout/Navbar.tsx`
```
header: bg-surface border-b border-border
container: max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between
logo text: text-[19px] font-bold leading-7 text-text-darkest
nav links: text-sm font-medium text-text-dark hover:text-accent transition-colors
CTA button: bg-accent text-accent-foreground px-4 py-2 rounded-md text-sm font-medium
```

### Footer
**File:** `components/layout/Footer.tsx`
```
footer: bg-surface border-t border-border py-8 px-6
container: max-w-[1440px] mx-auto flex items-center justify-between
logo text: text-base font-bold text-text-darkest
nav links: text-sm text-text-secondary hover:text-text-primary transition-colors
```

### Hero
**File:** `components/homepage/Hero.tsx`
```
section: bg-surface pt-20 pb-0 px-6
headline: text-5xl font-bold text-text-primary leading-tight mb-5
subheadline: text-base text-text-secondary leading-relaxed
primary CTA: bg-accent text-accent-foreground px-5 py-2.5 rounded-md text-sm font-medium
secondary CTA: bg-surface border border-border text-text-primary px-5 py-2.5 rounded-md text-sm font-medium
dashboard card: rounded-2xl border border-border shadow-lg overflow-hidden
```

### HowItWorks
**File:** `components/homepage/HowItWorks.tsx`
```
section: py-24 px-6 (page background = bg-background)
grid: grid grid-cols-2 gap-16 items-center
section heading: text-3xl font-bold text-text-primary leading-snug
feature title: text-[15px] font-semibold text-text-primary
feature description: text-sm text-text-secondary leading-relaxed
image card: rounded-2xl border border-border shadow-lg overflow-hidden
```

### Features (Testimonial + CTA)
**File:** `components/homepage/Features.tsx`
```
testimonial section: py-20 px-6 bg-surface
quote text: text-xl font-medium text-text-primary leading-relaxed
user name: text-sm font-medium text-text-primary
user title: text-xs text-text-muted
CTA section: bg-cta-gradient py-24 px-6 (gradient defined in globals.css)
CTA heading: text-4xl font-bold text-white leading-tight
CTA subtext: text-sm text-white/80 leading-relaxed
CTA primary btn: bg-white text-accent px-5 py-2.5 rounded-md text-sm font-medium
CTA secondary btn: border border-white/40 text-white px-5 py-2.5 rounded-md text-sm font-medium
```
