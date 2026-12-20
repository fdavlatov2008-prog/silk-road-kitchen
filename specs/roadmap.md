# Roadmap

Each phase has its own plan, requirements and validation checklist. Checkmarks track implementation. See the validation notes for what was exercised.

## Phase 1 — [Home screen](2026-12-20-home/plan.md)

- [ ] Start a clean Expo Router project without sample routes.
- [ ] Create the app shell and shared styles.
- [ ] Add the home page with booking and menu actions.

## Phase 2 — [Menu and dish details](2026-12-20-menu/plan.md)

- [ ] Add a typed MenuItem catalog and bundled images.
- [ ] Group the list by category and open the selected dish.
- [ ] Implement portion selection and keep the draft while switching tabs.

## Phase 3 — [Table availability](2026-12-20-tables/plan.md)

- [ ] Model a table, a guest, a slot and the reservation lifecycle.
- [ ] Build the date, party and time controls with availability feedback.
- [ ] Use two-hour seatings and recheck the slot before accepting.

## Phase 4 — [Pre-order and confirmation](2026-12-20-pre-order/plan.md)

- [ ] Build quantity, subtotal and sum functions.
- [ ] Calculate kitchen start from the longest parallel preparation.
- [ ] Add review, a table-only path and a numbered confirmation.

## Phase 5 — [My bookings](2026-12-20-bookings/plan.md)

- [ ] Save and restore reservations using AsyncStorage.
- [ ] Present the reference, table, date, time, guest count, food and status.
- [ ] Add two-step cancellation. Verify the full flow and offer an offline browser build.
