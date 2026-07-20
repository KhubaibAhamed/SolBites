# ai-service (Python / FastAPI)

Phase 3 — demand forecasting & inventory suggestions for home chefs.

Deliberately built *after* order-service and subscription-service have accumulated
real order history, since the forecasting model needs historical data to be useful.
Will expose an internal REST endpoint that chef-service/order-service (or the chef
dashboard directly) can call for:
- Predicted order volume for the next day
- Ingredient-level restock urgency (Low/Medium/High)
- Menu optimization suggestions based on predicted demand + ingredient availability
