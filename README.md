# Frontend Mentor - Article Preview Component Solution

This is my solution to the [Article preview component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT). This project focuses on building a highly interactive and responsive card with complex state management for the share functionality.

![Design Preview](./design/desktop-preview.jpg)

## Tech Stack

- **HTML5** (Semantic markup)
- **Tailwind CSS v4** (Modern styling via CDN)
- **Vanilla JavaScript** (State management & DOM manipulation)
- **Remix Icon** (Icon library)
- **Google Fonts** (Manrope)

## Project Overview

In this project, I implemented a robust interactive share system that behaves differently based on the device's screen size. Unlike simple toggle scripts, this project uses a centralized UI update logic to ensure a seamless experience across mobile and desktop.

### Key Features & Learnings

- **Centralized UI State**: Implemented a `isShareOpen` state that controls all visual aspects of the component. A single `updateUI()` function acts as the "Source of Truth," ensuring the UI stays consistent.
- **Responsive Logic with JS**: 
  - Used `window.matchMedia` to detect screen changes dynamically.
  - Implemented a listener that automatically resets the share state when switching between mobile and desktop views to prevent layout glitches.
- **Advanced DOM Manipulation**:
  - Developed a reusable `toggleClasses` utility to handle multiple Tailwind class transitions efficiently using the spread operator.
  - Implemented a "Click Outside" feature using `document.addEventListener` and `.contains()` so users can close the share menu by clicking anywhere else on the screen.
- **Tailwind CSS v4 Implementation**: 
  - Utilized the latest Tailwind v4 engine for rapid styling.
  - Added smooth micro-interactions using `transition-all`, `scale`, and `opacity` for a professional feel.
- **Accessibility & Clean Code**:
  - Used semantic tags like `<article>`, `<figure>`, `<footer>`, and `<time>`.
  - Documented functions using **JSDoc** for better code maintainability and IDE support.
  - Prevented event bubbling issues using `e.stopPropagation()` on primary interactive elements.
