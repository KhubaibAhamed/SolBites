# subscription-service

Not yet implemented. Will follow the same TDD pattern as `order-service`:
- `Subscription` entity: cadence (DAILY/WEEKLY/MONTHLY), active period, chefId, userId
- Scheduled job emits an `OrderRequested` Kafka event daily for each active subscription
- `order-service` consumes that event to auto-create the day's order

Comes formally in a later stage of the SolBites build workflow.
