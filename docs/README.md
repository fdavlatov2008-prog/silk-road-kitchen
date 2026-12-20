# Silk Road Kitchen | Design

A guest books a table for four on Friday at 19:00. One plov costs 45 000 UZS and two salads cost 30 000 UZS in total. The kitchen starts the plov at 18:00 so the order is ready when the guests arrive.

[Design notes](design.md) · [Validation](checks.md) · [Home screen](home.jpg) · [Booking confirmation](confirmation.jpg)

Each preview shows the original handwriting. Select a preview to open the full camera photo.

## 1. Wireframes

### Menu, dish details and table selection

[![Menu, dish details and table selection](previews/01.svg)](wireframes/01-menu-details-booking.webp)

### Pre-order, confirmation and My bookings

[![Pre-order totals, booking reference and upcoming reservations](previews/02.svg)](wireframes/02-preorder-confirmation-bookings.webp)

## 2. Guest flow

[![Booking a table with a pre-order and changing time if the table is unavailable](previews/03.svg)](wireframes/03-guest-flow.webp)

Some arrow labels are faint. From **Book a table**, tap **Check availability**. If no table is free, choose another time and check again. Otherwise tap **Choose dishes**. Add one plov, return to the menu, add two salads, then tap **View pre-order** and **Confirm booking**. Open **My bookings** to see the result.

## 3. UML class diagram

[![Customer, Booking, Table, PreOrder, OrderItem and MenuItem](previews/04.svg)](uml/01-class-diagram.webp)

The box below OrderItem is MenuItem. An order item refers to exactly one menu item. The same dish can appear in many different orders. A booking owns its optional pre-order, which in turn owns its order items.

## 4. UML sequence diagram

[![Messages exchanged by the guest, app, booking service, table and kitchen](previews/05.svg)](uml/02-sequence-diagram.webp)

The kitchen exchange at the lower right is hard to read. The service sends `sendPreOrder(items, startTime)` to the kitchen and receives an acknowledgement before returning the booking number to the app. The prototype models this exchange with a local ticket stored with the booking.
