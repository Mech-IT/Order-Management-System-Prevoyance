# Order Management System

A complete backend system with Admin and User panels built using Node.js, Express, PostgreSQL, and Prisma ORM.

## Features

### Admin Panel
- ✅ Admin login with JWT authentication
- ✅ Add new products
- ✅ Update product stock
- ✅ Update/Delete products
- ✅ View all orders
- ✅ Update order status

### User Panel
- ✅ User registration and login
- ✅ View available products
- ✅ Place orders with multiple items
- ✅ View order history (user's own orders only)
- ✅ Cancel orders
- ✅ Automatic stock management

### Security & Validation
- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Comprehensive input validation
- ✅ Role-based access control (Admin/User)
- ✅ Database transactions for data integrity

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcryptjs
- **Validation:** express-validator

## Installation & Setup

### 1. Prerequisites
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### 2. Clone and Install

```bash
# Install dependencies
npm install
```

### 3. Database Setup

```bash
# Create a PostgreSQL database
createdb order_management_db

# Or using psql
psql -U postgres
CREATE DATABASE order_management_db;
\q
```

### 4. Environment Configuration

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/order_management_db?schema=public"

# Server
PORT=5000
NODE_ENV=development

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Admin Credentials
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin@123
ADMIN_NAME=System Admin
```

**Important:** Replace `username` and `password` in DATABASE_URL with your PostgreSQL credentials.

### 5. Run Prisma Migrations

```bash
# Generate Prisma Client
npx prisma generate

# Run migrations to create database tables
npx prisma migrate dev --name init
```

### 6. Create Admin User

```bash
node scripts/createAdmin.js
```

This will create an admin user with credentials from your `.env` file.

### 7. Start Server

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will start on `http://localhost:5000`

## API Endpoints

### Admin Endpoints

#### Authentication
```
POST /api/admin/login
Body: { email, password }
```

#### Product Management (Requires Admin Token)
```
POST   /api/admin/products           - Add new product
GET    /api/admin/products           - Get all products
PUT    /api/admin/products/:id       - Update product
PATCH  /api/admin/products/:id/stock - Update stock
DELETE /api/admin/products/:id       - Delete product
```

#### Order Management (Requires Admin Token)
```
GET   /api/admin/orders          - Get all orders
PATCH /api/admin/orders/:id/status - Update order status
```

### User Endpoints

#### Authentication
```
POST /api/user/register
Body: { email, password, name, phone?, address? }

POST /api/user/login
Body: { email, password }
```

#### Product Browsing (Requires User Token)
```
GET /api/user/products     - Get all available products
GET /api/user/products/:id - Get single product
```

#### Order Management (Requires User Token)
```
POST  /api/user/orders          - Place order
GET   /api/user/orders          - Get user's orders
GET   /api/user/orders/:id      - Get single order
PATCH /api/user/orders/:id/cancel - Cancel order
```

## Postman Testing

### 1. Setup Environment Variables in Postman

Create a Postman environment with:
- `base_url`: `http://localhost:5000`
- `admin_token`: (will be set after admin login)
- `user_token`: (will be set after user login)

### 2. Test Flow

#### Admin Flow:
1. **Admin Login**
   - POST `{{base_url}}/api/admin/login`
   - Save token to `admin_token` environment variable

2. **Add Products**
   - POST `{{base_url}}/api/admin/products`
   - Headers: `Authorization: Bearer {{admin_token}}`
   - Body:
   ```json
   {
     "name": "iPhone 15",
     "description": "Latest Apple smartphone",
     "price": 999.99,
     "stock": 50,
     "category": "Electronics",
     "imageUrl": "https://example.com/iphone15.jpg"
   }
   ```

3. **View All Orders**
   - GET `{{base_url}}/api/admin/orders`
   - Headers: `Authorization: Bearer {{admin_token}}`

#### User Flow:
1. **User Registration**
   - POST `{{base_url}}/api/user/register`
   - Body:
   ```json
   {
     "email": "user@example.com",
     "password": "User@123",
     "name": "John Doe",
     "phone": "1234567890",
     "address": "123 Main St, City"
   }
   ```

2. **User Login**
   - POST `{{base_url}}/api/user/login`
   - Save token to `user_token`

3. **View Products**
   - GET `{{base_url}}/api/user/products`
   - Headers: `Authorization: Bearer {{user_token}}`

4. **Place Order**
   - POST `{{base_url}}/api/user/orders`
   - Headers: `Authorization: Bearer {{user_token}}`
   - Body:
   ```json
   {
     "items": [
       {
         "productId": 1,
         "quantity": 2
       },
       {
         "productId": 2,
         "quantity": 1
       }
     ]
   }
   ```

5. **View My Orders**
   - GET `{{base_url}}/api/user/orders`
   - Headers: `Authorization: Bearer {{user_token}}`

## Validation Rules

### User Registration
- Email: Must be valid email format
- Password: Min 6 chars, must contain uppercase, lowercase, and number
- Name: Min 2 characters
- Phone: Optional, must be 10 digits

### Product Creation
- Name: Min 2 characters
- Price: Must be positive number
- Stock: Must be non-negative integer
- Image URL: Optional, must be valid URL

### Order Placement
- Items: Must have at least one item
- Product ID: Must be valid integer
- Quantity: Must be at least 1

## Database Schema

### Tables
- **admins**: Admin user accounts
- **users**: Customer accounts
- **products**: Product catalog
- **orders**: Customer orders
- **order_items**: Individual items in orders

### Relationships
- User → Orders (One-to-Many)
- Order → OrderItems (One-to-Many)
- Product → OrderItems (One-to-Many)

## Prisma Studio

To view and manage database visually:

```bash
npx prisma studio
```

This opens a web interface at `http://localhost:5555`

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "field": "fieldName",
      "message": "Validation error"
    }
  ]
}
```

## Security Features

- Passwords are hashed using bcrypt
- JWT tokens expire after configured time
- Role-based access control (Admin/User)
- Input validation on all endpoints
- SQL injection protection via Prisma ORM
- Users can only access their own orders

## Development Tips

1. Use `npm run dev` for auto-reload during development
2. Check logs for detailed error information
3. Use Prisma Studio to inspect database
4. Test with Postman collections
5. Keep JWT_SECRET secure in production

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check DATABASE_URL format
- Ensure database exists

### Prisma Issues
```bash
npx prisma generate
npx prisma migrate reset
```

### Port Already in Use
Change PORT in `.env` file


## Author

Pritam Dupare

---

**Note:** This is a learning project. For production use, add additional security measures, rate limiting, and comprehensive testing.