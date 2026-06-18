# ER Diagram

```mermaid
erDiagram
  USER ||--o{ RATING : submits
  STORE ||--o{ RATING : receives
  USER ||--o| STORE : owns
  USER ||--o{ ACTIVITY : performs
  STORE ||--o{ ACTIVITY : records

  USER {
    string id
    string name
    string email
    string password
    string address
    string role
  }

  STORE {
    string id
    string name
    string email
    string address
    string ownerId
  }

  RATING {
    string id
    string userId
    string storeId
    int rating
  }

  ACTIVITY {
    string id
    string type
    string actorId
    string storeId
  }
```
