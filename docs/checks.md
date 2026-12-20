# Validation

## Shared model

Node 24 runs the tests in tests/ directly. The ten checks exercise the catalog, quantities, table conflicts and release, Tashkent dates, opening times, suggested slots, contact validation, kitchen preparation and cancellation.

## Offline browser edition

The browser edition uses the same src/model.ts and bundled photos as the Expo app. Its HTML interface is separate from React Native. With network access disabled, the Chrome test opened all five dishes, retried a full Friday evening slot, confirmed the 75 000 UZS order, reloaded bookings, cancelled, then reserved a table without food. Width checks covered 320, 360, 390, 430 and 1280 pixels.

Run `npm run offline` and `node scripts/check-preview.cjs` with Node 24 and Chrome installed. The preview is a local simulation. The two screenshots in this folder were captured from the offline browser edition with sample data.

## Expo acceptance

Run `npx tsc --noEmit` and `npm run export:web` with the project dependencies installed. Use the Expo web build or a compatible Expo Go client for the phase-specific checks under specs/. A passing model test alone does not confirm native device compatibility.
