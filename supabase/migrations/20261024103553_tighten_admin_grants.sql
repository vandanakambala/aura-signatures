/*
# Tighten grants on bookings and enquiries

1. Why
- The initial migration granted SELECT, INSERT, UPDATE, DELETE on bookings to authenticated. Only admins (per RLS) can read/update, and writes happen through the service-role edge functions. Restrict authenticated to SELECT + UPDATE on bookings and SELECT on enquiries/notification_deliveries so a non-admin authenticated session cannot insert or delete customer data.

2. Changes
- Revoke INSERT, DELETE on bookings from authenticated.
- Revoke INSERT, UPDATE, DELETE on enquiries and notification_deliveries from authenticated.
- Keep service_role full access for the edge functions.
*/

REVOKE INSERT, DELETE ON public.bookings FROM authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.enquiries FROM authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.notification_deliveries FROM authenticated;
