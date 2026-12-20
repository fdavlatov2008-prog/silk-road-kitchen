# Design notes

The [five notebook photos](README.md) show the guest screens, decision points and UML diagrams. The contact fields on the review screen and the two-hour pre-order rule are included in the working app.

## Guest journey
Home → Book a table → Friday, 19:00, 4 people → Check availability. If full, choose an alternative and check again. Otherwise choose dishes → Menu → Plov → add 1 → Salad → add 2 → View pre-order → 75 000 UZS → enter demo contact → Confirm booking → My bookings.

Menu is also accessible directly from Home. Table-only guests can go straight to review.

## Class relationships
- Customer (1) makes Booking (0..*).
- Booking (0..*) reserves Table (1).
- Booking (1) owns PreOrder (0..1).
- PreOrder (1) owns OrderItem (1..*).
- OrderItem (0..*) references MenuItem (1).

## Sequence
The guest chooses a slot. The app asks the booking service to find a table. Each table is checked for capacity and time conflicts. The service returns a table or suggests a new time. The guest chooses quantities. On confirmation the service checks again, creates a booking and an optional pre-order, saves the combined record and returns the reference. The local kitchen ticket receives the quantities and prep time. Cancelled orders do not appear as active tickets.
