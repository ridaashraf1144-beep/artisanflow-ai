# Project memory

## Product intent & audience

- **ArtisanFlow AI** – an "Agentic Assistant for Handmade Businesses": a single-page tool that turns customer DMs (Instagram/WhatsApp) into ready-to-send replies, color/thread pairings, and price quotes for handmade garment sellers.
- Target user: small handmade/garment business owners (Pakistani market — PKR pricing, TCS/Leopards couriers, Roman Urdu customer messages).
- Core demo flow: paste inquiry → configure business rules → run AI agent → animated execution tracker (~3.5s, Pending→Running→Completed per step) → four output cards (reply, color/thread swatches, order summary/quote, seller checklist).

## Brand personality & voice

- Warm-meets-modern SaaS: professional tooling with a crafted, artisan feel.
- AI-generated replies are natural, polite, seller-toned — conversational, tailored to English or Roman Urdu per selector.
- Presets tuned to scenario (e.g., Bridal Suit preset adjusts language and business rules automatically).

## Visual design & UX direction

- Two-column workspace: left = input (message textarea, language toggle, collapsible Quick Business Rules, Run AI Agent button); right = agent output.
- Deep charcoal/slate base with emerald/maroon accents, crisp white cards, soft shadows; Lucide icons throughout (including brand logo).
- Navbar: brand logo, pulsing "Agentic AI Workspace" live badge, "Load Sample Inquiry" dropdown with 3 presets (Bridal Suit, Casual Kurti, Roman Urdu Velvet Shawl).
- Motion: shimmer progress bar on active tracker step; output cards revealed smoothly after tracker completes.
- Copy buttons (Copy Reply, Copy Order Card) are functional, not decorative.

## Decisions, constraints & rationale

- Built with Vite + React + Tailwind; no extra UI/theme packages installed (per global instructions in `.bolt/prompt`).
- Agent logic is 100% local and keyword-based (garments: bridal/kurti/shawl/lehenga; fabrics: velvet/silk/organza; colors: maroon/black; urgency: "urgent"/"jaldi"; price questions) so the demo never fails and needs no API key or database.
- `generateWithGeminiAPI` placeholder exists (clean, well-commented) for optional live API later; falls back safely to the local engine.
- Pricing/quotes derived from Quick Business Rules inputs (Base Price PKR, delivery days e.g. 10–14, courier TCS/Leopards) combined with keyword detection (customization level, urgency).
- Tailwind config uses ESM (no `require`); build and type checks pass.
- Modules imported via `@/` alias per project convention.

## Open questions & assumptions

- Assumes single-seller, single-session usage (no persistence/backend yet).
- Keyword engine coverage (languages beyond English/Roman Urdu, more garments/fabrics) may need expansion as real inquiries vary.
- Exact Gemini API integration shape (endpoint, auth handling) is undefined until the user supplies a key.
- Aesthetic direction allows either charcoal/slate or emerald/maroon accents — final balance is inferred, not confirmed.
- Price estimate ranges and delivery-window math are heuristic; real seller rates may differ.