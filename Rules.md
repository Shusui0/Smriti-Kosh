# AI Coding Rules & Boundaries

## 1. Package & Dependency Constraints
* **Approved Core**: Vite, React, React-DOM, Lucide-React (for clear accessible icons).
* **Styling**: Native Vanilla CSS with CSS Variables for theme & high contrast modes. Avoid Tailwind unless requested.
* **Voice/Audio**: Pure Browser Native APIs (`window.SpeechRecognition`, `window.speechSynthesis`). No unnecessary external heavy speech dependencies.

## 2. Code Quality & Accessibility Standards
* **Accessibility First**: Every interactive element MUST have `aria-label`, large touch targets (min 48x48px for mobile accessibility), clear visual focus indicators, and high color contrast ratio (> 4.5:1 / 7:1 for AAA).
* **Mobile-Responsive**: Single column mobile-first layouts, tap-friendly buttons, card views readable on all smartphone screens.
* **Error Resilience**: Graceful fallbacks when browser doesn't support Web Speech API (fallback to text-based UI with clear feedback).

## 3. Scope Boundaries
* Focus on core functionality: search, voice input/output, category/region indexing, simple contribution form, and high accessibility settings.
* Do not bloat with unnecessary backend databases or auth setup until requested; provide rich local data indexing with localStorage sync.
