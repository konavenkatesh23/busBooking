# 🚀 Complete Setup Checklist

## Flow: Website → Angular → API → Database

```
Browser (Website)
     ↓
Angular App (Port 4200)
     ↓
Node.js API (Port 3000)
     ↓
MySQL Database
```

---

## ✅ STEP 1: MySQL Database Setup

### 1a. Create Database
```bash
mysql -u root -p < database/bus_booking.sql
```

If no password:
```bash
mysql -u root < database/bus_booking.sql
```

### 1b. Verify Database
```bash
mysql -u root -p
USE bus_booking_db;
SHOW TABLES;
SELECT COUNT(*) FROM locations;
SELECT COUNT(*) FROM vendors;
SELECT COUNT(*) FROM bus_schedules;
```

You should see:
- ✅ 10 locations (including Bhimavaram, Vishakapatanam)
- ✅ 6 vendors (including King RoadLines)
- ✅ 12 bus schedules (including Kona Express)

---

## ✅ STEP 2: Backend Setup

### 2a. Install Dependencies
```bash
cd backend
npm install
```

### 2b. Configure .env
Edit `backend/.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=bus_booking_db
API_PORT=3000
```

### 2c. Start Backend Server
```bash
npm start
```

You should see:
```
🚀 Server running on http://localhost:3000
```

### 2d. Test Backend
Open browser and test each endpoint:

**Get All Locations:**
```
http://localhost:3000/api/BusBooking/GetAllLocation
```
Should return JSON with locations.

**Get All Vendors:**
```
http://localhost:3000/api/BusBooking/GetAllVendor
```

**Get All Bus Schedules:**
```
http://localhost:3000/api/BusBooking/GetAllBusSchedules
```

---

## ✅ STEP 3: Angular Frontend Setup

### 3a. Verify Service Configuration
Check `src/app/services/bus-booking.service.ts`:
```typescript
private apiUrl = 'http://localhost:3000/api/BusBooking';
```
✅ Should point to localhost:3000

### 3b. Start Angular App
```bash
ng serve --open
```

App will open at: http://localhost:4200

---

## ✅ STEP 4: Test Full Integration

### 4a. Test Admin → Locations
1. Go to http://localhost:4200
2. Click **Admin** → **Location Management**
3. Add new location
4. **Check Database:**
   ```bash
   mysql -u root -p -e "USE bus_booking_db; SELECT * FROM locations;"
   ```
5. ✅ Your new location should appear in database

### 4b. Test Admin → Vendors
1. Go to **Admin** → **Vendor Management**
2. Add new vendor
3. **Check Database:**
   ```bash
   mysql -u root -p -e "USE bus_booking_db; SELECT * FROM vendors;"
   ```
4. ✅ Your new vendor should appear in database

### 4c. Test Admin → Bus Schedules
1. Go to **Admin** → **Bus Schedule**
2. Add new bus schedule (with existing locations and vendors)
3. **Check Database:**
   ```bash
   mysql -u root -p -e "USE bus_booking_db; SELECT * FROM bus_schedules;"
   ```
4. ✅ Your new schedule should appear with location and vendor names

### 4d. Test Website → Search & Book
1. Go to **Website** → **Search**
2. Select From/To locations and travel date
3. Click **Search Buses**
4. ✅ Should show buses from database
5. Click on bus to book
6. **Check Bookings:**
   ```bash
   mysql -u root -p -e "USE bus_booking_db; SELECT * FROM bookings;"
   ```
7. ✅ Your booking should appear in database

---

## 🔍 Troubleshooting

### Backend Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
**Fix:** MySQL is not running. Start MySQL:
```bash
mysql.server start    # Mac
# or start MySQL from Windows Services
```

### Port 3000 Already in Use
**Fix:** Change API_PORT in `.env`:
```env
API_PORT=3001
```

### CORS Error in Browser
**Fix:** Backend has CORS enabled. Make sure backend is running.

### No Data Showing
**Fix:** Make sure:
1. ✅ MySQL database created (`SHOW TABLES;`)
2. ✅ Backend is running (`npm start`)
3. ✅ Angular pointing to `localhost:3000`
4. ✅ Open browser DevTools → Network tab to check API calls

---

## 📋 Command Quick Reference

```bash
# Terminal 1: Start Backend
cd backend
npm install
npm start

# Terminal 2: Start Frontend
ng serve --open

# Terminal 3: Check Database
mysql -u root -p -e "USE bus_booking_db; SELECT * FROM locations;"
```

---

## ✨ Success Indicators

When everything is working:
- ✅ Backend running on port 3000
- ✅ Angular running on port 4200
- ✅ Adding locations/vendors/schedules saves to database
- ✅ Searching buses shows data from database
- ✅ Booking creates entry in database
- ✅ All CRUD operations work (Create, Read, Update, Delete)

---

**Need Help?** Check browser Console (F12) and backend terminal for errors!
