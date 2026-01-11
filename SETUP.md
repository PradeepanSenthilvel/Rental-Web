# Quick Setup Guide

## Installation Steps

1. **Navigate to project directory:**
   ```bash
   cd student-rental-france
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Visit: http://localhost:3000

## Available Pages

- **Homepage:** http://localhost:3000
- **Listings:** http://localhost:3000/listings
- **Sign In:** http://localhost:3000/signin
- **Sign Up:** http://localhost:3000/signup
- **Landlord:** http://localhost:3000/landlord
- **Admin Dashboard:** http://localhost:3000/admin
- **Add Property:** http://localhost:3000/admin/add
- **Payment:** http://localhost:3000/payment
- **How It Works:** http://localhost:3000/how-it-works

## Security Features Implemented

- Secure headers configuration
- Input sanitization utilities
- Password validation
- XSS protection
- CSRF protection ready
- Environment variables for sensitive data

## Database Connection

Database connection will be added after testing. Currently using mock data for demonstration.

## Payment Integration

Payment page is ready with secure structure. Payment gateway integration will be connected after database setup.

## Notes

- All authentication flows are structured and ready for backend integration
- Admin dashboard is fully functional with mock data
- Premium calendar component is implemented
- Responsive design works on all devices
- All pages follow security best practices
