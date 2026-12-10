# Pet Shop: Admin Panel

The admin panel of the Pet Shop web application. Here pets and categories are created and managed; the [shop](https://github.com/khato21/pet-shop-frontend) shows them to customers.

## Related repositories

- Admin panel (this repo): https://github.com/khato21/pet-shop
- Shop: https://github.com/khato21/pet-shop-frontend
- WebSocket server: https://github.com/khato21/pet-shop-websocket

## Features

- Create, read, update and delete **pets** (name, price in USD and GEL, description, popularity, stock)
- Create, read, update and delete **categories**
- Add pets to categories and remove them
- **Real-time updates with WebSocket**: when a pet is sold in the shop, its stock and sales appear in the admin panel right away, without refreshing the page

## Data

The data is stored through a REST API used in the course (the "resources" section), in three collections:

- `animals`: id, name, priceUSD, priceGEL, description, isPopular, stock
- `categories`: id, title, description
- `animals_with_categories`: id, animal_id, category_id (links pets to categories)

Authentication is not part of this project: it was built before that topic was covered in the course.

## Tech stack

- React
- TypeScript
- Redux
- styled-components
- REST API
- WebSocket

## Getting started

```bash
npm install
npm run dev
```

The API server and the WebSocket server need to be running as well.
