# shopbrick-btcpay-express ![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

Express.js server that allows ShopBrick to create and query BTCPay Server invoices without exposing BTCPay API credentials to the browser.

This project implements the same HTTP API as **shopbrick-btcpay-worker**, making it a great choice for developers who prefer deploying to their own VPS, Docker container, or Node.js hosting instead of Cloudflare Workers.

If you prefer a serverless deployment, check out **shopbrick-btcpay-worker**:

https://github.com/shopbrick/shopbrick-btcpay-worker

---

## Features

* Create BTCPay invoices
* Store full ShopBrick cart metadata
* Query invoice status
* Redirect customers to BTCPay checkout
* Works with static ShopBrick deployments
* Deploy on any VPS or Node.js hosting

---

## Requirements

* Node.js 20+
* BTCPay Server

---

## Installation

```bash
git clone https://github.com/shopbrick/shopbrick-btcpay-express.git

cd shopbrick-btcpay-express

npm install
```

---

## Local Development

Create a `.env` file:

```bash
BTCPAY_URL=https://btcpay.example.com
BTCPAY_STORE_ID=xxxxxxxx
BTCPAY_API_KEY=xxxxxxxx
PORT=8787
```

Start the server:

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:8787
```

---

## Create Invoice

Request:

```http
POST /invoice
```

Body:

```json
{
  "cart": [
    {
      "pvk": "hoodie-black",
      "qty": 2,
      "price": 39.99,
      "currency": "GBP"
    }
  ],
  "returnUrl": "http://localhost:3000/payment-status"
}
```

Response:

```json
{
  "invoiceId": "...",
  "checkoutUrl": "...",
  "statusUrl": "..."
}
```

Example:

```bash
curl \
  -X POST \
  http://localhost:8787/invoice \
  -H "Content-Type: application/json" \
  -d '{
    "cart": [
      {
        "pvk":"hoodie-black",
        "qty":2,
        "price":39.99,
        "currency":"GBP"
      }
    ],
    "returnUrl":"http://localhost:3000/payment-status"
  }'
```

---

## Get Invoice Status

Request:

```http
GET /invoice/:id
```

Response:

```json
{
  "invoiceId": "...",
  "status": "Settled",
  "metadata": {}
}
```

---

## Production Deployment

Set the required environment variables:

```bash
BTCPAY_URL=https://btcpay.example.com
BTCPAY_STORE_ID=xxxxxxxx
BTCPAY_API_KEY=xxxxxxxx
PORT=8787
```

Then start the server:

```bash
npm install

npm start
```

The application can be deployed to:

* VPS
* Docker
* Railway
* Render
* Fly.io
* DigitalOcean App Platform
* AWS
* Google Cloud
* Azure
* Any Node.js hosting

---

## Configuration

| Variable          | Description                             |
| ----------------- | --------------------------------------- |
| `BTCPAY_URL`      | BTCPay Server URL                       |
| `BTCPAY_STORE_ID` | BTCPay Store ID                         |
| `BTCPAY_API_KEY`  | BTCPay API Key with invoice permissions |
| `PORT`            | HTTP server port                        |

---

## ShopBrick Configuration

Configure ShopBrick to use your Express server.

Example:

```yaml
btcPayWorkerUrl: https://payments.example.com
```

The configuration key remains `btcPayWorkerUrl` for compatibility with the Cloudflare Worker implementation. The backend implementation is transparent to ShopBrick.

---

## Cloudflare Worker Alternative

This repository provides a Node.js + Express implementation.

If you prefer a globally distributed serverless deployment, use **shopbrick-btcpay-worker**, which exposes the exact same API:

https://github.com/shopbrick/shopbrick-btcpay-worker

Because both projects implement the same API contract, switching between them only requires changing the `btcPayWorkerUrl` in your ShopBrick configuration.

---

## License

MIT
