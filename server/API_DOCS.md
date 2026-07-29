# Smart Public Problem Reporter - API Documentation

Base URL: `http://localhost:5000/api`

## Auth

### Register
- **POST** `/auth/register`
- Body:
```json
{
  "name": "Citizen User",
  "email": "citizen@example.com",
  "password": "123456",
  "role": "citizen"
}
```

### Login
- **POST** `/auth/login`
- Body:
```json
{
  "email": "citizen@example.com",
  "password": "123456"
}
```

### Get Profile
- **GET** `/auth/me`
- Header: `Authorization: Bearer <token>`

## Complaints

### Create Complaint
- **POST** `/complaints`
- Header: `Authorization: Bearer <token>`
- Content-Type: `multipart/form-data`
- Fields: `title`, `description`, `location`, optional `lat`, `lng`, optional `image`

### List Complaints
- **GET** `/complaints`
- Header: `Authorization: Bearer <token>`
- Query:
  - `page=1`
  - `limit=10`
  - `status=pending|in_progress|resolved`
  - `search=<text>`
  - `location=<text>`
  - `startDate=2026-01-01`
  - `endDate=2026-01-31`
  - `mine=true`

### Update Complaint Status (Admin)
- **PATCH** `/complaints/:id/status`
- Header: `Authorization: Bearer <admin-token>`
- Body:
```json
{
  "status": "in_progress"
}
```

### Delete Complaint (Admin)
- **DELETE** `/complaints/:id`
- Header: `Authorization: Bearer <admin-token>`
