# Database Schema

## User
- id
- name
- email
- password
- address
- role
- refreshToken
- createdAt
- updatedAt

## Store
- id
- name
- email
- address
- ownerId
- createdAt
- updatedAt

## Rating
- id
- userId
- storeId
- rating
- createdAt
- updatedAt

## Activity
- id
- type
- actorId
- storeId
- details
- createdAt

See [prisma/schema.prisma](../prisma/schema.prisma) for the authoritative model definitions.
