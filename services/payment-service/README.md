# payment-service

Not yet implemented. Wraps the third-party payment processor (Razorpay/Stripe/Paytm).
Per the Security Guidelines: never store raw card data; only store processor references
(payment intent IDs, transaction status). Publishes `PaymentCompleted` / `PaymentFailed`
events to Kafka for order-service and subscription-service to consume.
