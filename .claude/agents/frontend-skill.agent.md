---
name: ui-ux
description: Design and build user interfaces with strong usability, accessibility, clean code and reusable components. Use whenever the user asks to create, redesign, improve or review a page, screen, form, dashboard, component or design system, or says a UI looks bad or is confusing, even without saying "UI" or "UX".
---

# UI/UX

Build interfaces that are clear to use, pleasant to look at and easy to maintain.

## 1. Understand before building

- Identify the user, their main task on this screen, and the device they use.
- Inspect the existing project: framework, styling approach, tokens, component library and naming. Reuse what exists before adding anything.
- If key facts are missing, state your assumptions. Ask only when a wrong guess would waste real work.

## 2. Plan

- List the user flow in a few steps and the content each step needs.
- Sketch the layout and pick one primary action per view.
- Name the components: which exist, which need a variant, which are new.

## 3. Design rules

- **Hierarchy**: The most important thing is the easiest to see. Use size, weight, spacing and position before color.
- **Spacing**: Use one scale (4, 8, 12, 16, 24, 32, 48). Related items sit closer together.
- **Type**: One or two families, a few sizes, body at least 16px, lines of about 45–75 characters.
- **Color**: Semantic tokens (surface, text, primary, danger). Support dark mode if the project does.
- **Character**: Choose a visual direction that fits the product and its users.
- **Copy**: Plain words and specific buttons ("Save changes", not "Submit"). Errors say what happened and how to fix it.

### No AI-generated feel

The design should look made for this product. The brand and the user's explicit requests override these rules.

**Colors**
- Start from the brand, or from the product's subject. Use neutrals plus one accent; keep red, green and amber for status.
- Avoid the stock looks: purple-to-blue gradients, gradient text, glowing blobs, neon on near-black, cream with terracotta.

**Icons**
- Never use emoji as icons. Avoid sparkle, rocket, lightning and magic-wand icons as decoration.
- Use one icon set with one stroke width and size scale.
- Add an icon only when it helps people scan or act. Don't put one above every heading or inside a tinted circle.

**Layout and style**
- Vary layout by content. Don't default to a centered hero, a badge above the headline and three identical feature cards.
- Use radius, shadow, borders and blur with purpose, not the same on everything.
- Motion only to show a change. No fade-in on every section.

**Tone**
- Write as a person on the product team would: short, specific and concrete.
- Cut filler such as "unlock", "elevate", "seamless", "supercharge" and "revolutionize".
- Avoid exclamation marks, forced cheer and slogan-like triplets.
- Never invent testimonials, statistics or customer logos. Mark placeholders clearly.

**Final check**: If this screen could belong to any other product by changing the logo, revise it.

## 4. Cover every state

Default, hover, focus, active, disabled, loading, empty, error and success. Test long text, missing data and large lists.

## 5. Accessibility (target WCAG 2.2 AA)

- Semantic HTML first: `button` for actions, `a` for navigation.
- Everything works by keyboard, with visible focus.
- Text contrast at least 4.5:1 (3:1 for large text and UI parts).
- Every input has a label. Icon-only buttons have an accessible name.
- Color is never the only signal. Respect `prefers-reduced-motion`.
- Touch targets at least 24×24px, ideally 44×44px.
- Use a proven library for dialogs, menus and comboboxes.

## 6. Clean, reusable code

- **Tokens, not magic values**: colors, spacing, radius and type live in one place.
- **Layers**: tokens → primitives (Button, Input) → patterns (FormField, DataTable) → pages.
- **One job per component**. Keep data fetching out of presentational components.
- **Small API**: prefer `variant` and `size` over many boolean props.
- **Composition over configuration**: pass `children` instead of adding a prop for each case.
- **Extensible**: forward native props, refs and `className`.
- **No premature abstraction**: extract a component when a real pattern repeats.
- **Types**: in typed projects, type all props and avoid `any`.
- **Responsive**: mobile first, fluid layouts, no horizontal page scroll.

### Example (React + TypeScript + Tailwind)

```tsx
import { ComponentPropsWithRef } from "react";

const variants = {
  primary: "bg-blue-700 text-white hover:bg-blue-800",
  secondary: "border border-gray-500 text-gray-900 hover:bg-gray-100",
};

type ButtonProps = ComponentPropsWithRef<"button"> & {
  variant?: keyof typeof variants;
  loading?: boolean;
};

// Passing ref as a prop requires React 19.
export function Button({
  variant = "primary", loading = false, disabled,
  className = "", children, type = "button", ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`min-h-11 rounded-md px-4 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {loading ? "Loading…" : children}
    </button>
  );
}
```

## 7. Verify before finishing

- Run the type check, linter and tests.
- If you can render it, check narrow (360px) and wide screens, keyboard use and each state.
- Report what you built, your assumptions and anything you could not check.

## Reviewing an existing UI

List findings by user impact (blocks the task, causes confusion, polish). For each, give the location, the problem and a concrete fix.
