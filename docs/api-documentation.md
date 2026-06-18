# API Documentation

## Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/auth/refresh`
- `GET /api/auth/me`
- `POST /api/auth/change-password`

## Users
- `GET /api/users`
- `GET /api/users/:id`
- `POST /api/users`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`
- `PUT /api/users/me`
- `GET /api/users/dashboard/admin`

## Stores
- `GET /api/stores`
- `GET /api/stores/:id`
- `GET /api/stores/dashboard/owner`
- `POST /api/stores`
- `PUT /api/stores/:id`
- `DELETE /api/stores/:id`

## Ratings
- `POST /api/ratings`
- `PUT /api/ratings/:id`
- `GET /api/ratings/store/:storeId`

## Auth Header
Most protected endpoints expect:

```http
Authorization: Bearer <accessToken>
```
