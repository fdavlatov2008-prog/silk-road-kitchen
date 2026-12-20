# Silk Road Kitchen — mobile app

Silk Road Kitchen is a busy family restaurant in Tashkent. On Friday and Saturday
evenings every table is taken, and guests wait 40 minutes for plov that takes an
hour to cook. The restaurant wants a mobile app.

## Input from stakeholders

- **Dilshod (owner)** wants fewer empty tables from people who book and never come,
  and wants guests to order their main dishes in advance so the kitchen can start on time.
- **Malika (head chef)** needs pre-orders at least 2 hours before the booking, and
  wants to see each dish and its quantity, not just a total price.
- **Aziza (manager)** wants a simple app that her parents could use: big buttons,
  few steps, clear prices in UZS. It must work on both Android and iPhone.
- **Guests** told us: "I want to see the menu with photos and prices, pick a time,
  and know for sure that my table is booked."

## Run the project

This Expo Router and TypeScript app uses local data. It does not place a real reservation or contact a restaurant. The artwork is illustrative. Use fictitious contact details.

With Node 24 and npm installed:

```sh
npm install
npx tsc --noEmit
npm test
npx expo start
```

Open the web version with **w**, or open the project in an Expo Go client compatible with SDK 55. For a lightweight offline demo, run `npm run offline` and open `dist/Silk_Road_Kitchen.html`. Generating that file only needs Node 24. It embeds the same model and all six images. The browser and native editions have separate local storage.

## Try a dinner booking

1. Tap **Book a table**. The first choice is a future Friday at 19:00 for four, in Tashkent time.
2. Try 20:00 on Friday to see a fully booked period. Choose the suggested time, then check again.
3. Choose dishes. Open Plov and add one. Open Salad, increase to two and add them.
4. Review the pre-order. Check for **75 000 UZS** and a kitchen start of 18:00 for a 19:00 arrival.
5. Enter a sample name and phone number. Confirm and open **My bookings**. Reopen the app to verify storage. Cancelling releases the table.
6. A table-only booking is also available. Food requires at least two hours of notice.

## Project records

- [Design and screenshots](docs/README.md)
- [Mission](specs/mission.md), [technology](specs/tech-stack.md), [five-phase roadmap](specs/roadmap.md)
- [Checks and limitations](docs/checks.md)

The first version simulates a restaurant on one device. Its kitchen ticket is a local view of the order. No payments, messages or remote reservations are sent.
