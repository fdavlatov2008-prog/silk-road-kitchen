# Tech stack

| Layer | Choice and rationale |
|---|---|
| App | Expo SDK 55, TypeScript, React Native and React Native Web. Use Expo Router and its associated Expo libraries for file routes and tabs. |
| Interface | React Native StyleSheet, safe area insets and Expo vector icons. Warm ivory, deep teal and terracotta. Aim for 56-point primary actions and 18-point labels. |
| Data | Local TypeScript arrays for the menu, table capacities and a busy period. Bundled JPEGs allow browsing offline. |
| Persistence | AsyncStorage 2.2 on the device. Store one local list. An active pre-order doubles as the mock kitchen ticket. Do not enter real personal information into the demo. |
| Testing | TypeScript, Node 24 tests, Expo web export, Playwright browser checks. A small browser edition shares the booking logic and pictures for use without downloads. |

## Model
- Customer has name and phone. One customer can have many bookings.
- Table has number and seats. An active booking occupies a table for a two-hour seating.
- Booking has a reference, customer, table number, ISO date, HH:mm time, guests, status and an optional owned pre-order. Requested becomes confirmed on acceptance or cancelled on release.
- PreOrder has one or more OrderItems, a total in UZS and a cooking start time. OrderItem holds a menu ID, quantity, price and a snapshot of the name.
- MenuItem has an ID, name, category, preparation minutes, price and description. A separate image map holds the bundled photos.
- All restaurant times are Tashkent (UTC+5). Dishes are prepared in parallel. The longest duration sets the kitchen start.

## Run
Use Node 24, npm install, then npx expo start. Open the web version with w or use a matching Expo Go client. No database, external API, login, online payments or device permissions are required.
