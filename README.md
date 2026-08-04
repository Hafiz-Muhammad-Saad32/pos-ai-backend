# POS AI Backend (Testing Version)

Simple Express + MongoDB backend with two webhook endpoints that an AI (e.g. WhatsApp bot) can call.

## Setup

```bash
npm install
cp .env.example .env   # then fill in your MONGO_URI and API_KEY
npm run seed            # adds sample products
npm run dev              # starts server (needs nodemon) OR: npm start
```

## Endpoints

Both require header: `x-api-key: your_secret_key_here`

### 1. Check availability
`POST /api/check-stock`
```json
{
  "items": [
    { "name": "Chicken Burger", "quantity": 2 },
    { "name": "Coke", "quantity": 1 }
  ]
}
```

### 2. Create order
`POST /api/orders`
```json
{
  "items": [
    { "name": "Chicken Burger", "quantity": 2 },
    { "name": "Coke", "quantity": 1 }
  ]
}
```
Returns the created order + receiptNumber (this is your "parchi" data — print it however you like later).

## Folder structure
```
pos-ai-backend/
├── config/db.js
├── models/Product.js
├── models/Order.js
├── middleware/auth.js
├── routes/pos.js
├── seed.js
├── server.js
├── .env.example
└── package.json
```
