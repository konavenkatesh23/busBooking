# Setup and Installation Guide

## Prerequisites

Before you start, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Angular CLI** (optional but recommended)
- **Code Editor** (VS Code recommended)
- **Git** (for version control)

---

## Installation Steps

### Step 1: Navigate to Project Directory
```bash
cd d:\Sem\ 6\Angular\bus-booking-website-usingapi
```

### Step 2: Install Dependencies
```bash
npm install
```

This will download and install all required packages including:
- Angular 21.0.0
- Angular Common
- Angular Forms
- Angular Router
- Angular Platform Browser
- And other dependencies

### Step 3: Verify Installation
```bash
ng version
```

You should see Angular version 21.x.x displayed.

---

## Running the Application

### Development Server
```bash
npm start
```

The application will be available at:
```
http://localhost:4200
```

The app will automatically reload if you change any source files.

### Stop the Server
Press `Ctrl + C` in the terminal.

---

## Build for Production

To create a production-ready build:
```bash
npm run build
```

The optimized build will be created in the `dist/` directory.

---

## Project Structure Overview

```
bus-booking-website-usingapi/
├── src/
│   ├── app/                 # Application components
│   │   ├── admin/          # Admin module
│   │   ├── website/        # Website module
│   │   ├── models/         # Data models
│   │   ├── services/       # API services
│   │   ├── layout/         # Main layout
│   │   └── home/           # Home page
│   ├── styles.css          # Global styles
│   ├── main.ts             # Application entry point
│   └── index.html          # HTML template
├── angular.json            # Angular configuration
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript configuration
└── README.md              # Project README
```

---

## API Configuration

The project uses the following API:
```
Base URL: https://projectapi.gerasim.in/api/BusBooking
```

All API calls are configured in:
```
src/app/services/bus-booking.service.ts
```

### API Endpoints Used:
- `GetBusLocations` - Get all locations
- `GetVendors` - Get all vendors
- `GetSchedules` - Get all bus schedules
- `GetBookings` - Get all bookings
- `SearchSchedules` - Search buses by criteria
- And related ADD, UPDATE, DELETE endpoints

---

## Environment Configuration

### Development Environment
The application automatically uses the development configuration when running with `npm start`.

### Build Optimization
When building for production, Angular automatically:
- Minifies code
- Tree-shakes unused code
- Optimizes bundle size
- Enables AOT (Ahead-of-Time) compilation

---

## Troubleshooting

### Issue: npm install fails
**Solution:**
1. Clear npm cache:
   ```bash
   npm cache clean --force
   ```
2. Delete `node_modules` and `package-lock.json`:
   ```bash
   rmdir /s node_modules
   del package-lock.json
   ```
3. Try installing again:
   ```bash
   npm install
   ```

### Issue: Port 4200 already in use
**Solution:**
Specify a different port:
```bash
npm start -- --port 4201
```

### Issue: Module not found errors
**Solution:**
1. Make sure all dependencies are installed:
   ```bash
   npm install
   ```
2. Restart the development server:
   ```bash
   npm start
   ```

### Issue: API calls not working
**Solution:**
1. Check internet connection
2. Verify the API endpoint is correct:
   ```
   https://projectapi.gerasim.in/api/BusBooking
   ```
3. Open browser console (F12) and check for error messages
4. Check browser's Network tab in Developer Tools

### Issue: Application not loading
**Solution:**
1. Clear browser cache (Ctrl + Shift + Delete)
2. Try incognito/private window
3. Check console for JavaScript errors (F12)
4. Restart development server

---

## Code Editors Setup

### Visual Studio Code (Recommended)

#### Recommended Extensions:
1. **Angular Language Service** - Angular official extension
2. **ES7+ React/Redux/React-Native snippets** - Code snippets
3. **Prettier** - Code formatter
4. **ESLint** - Code linter

#### Installation:
1. Open VS Code
2. Go to Extensions (Ctrl + Shift + X)
3. Search and install each extension

---

## Development Workflow

### Starting Development
1. Open project in code editor
2. Open terminal in project root
3. Run `npm start`
4. Open `http://localhost:4200`
5. Make changes to files and see them hot-reload

### File Structure to Know
- Components: `.component.ts`, `.component.html`, `.component.css`
- Models/Interfaces: `.model.ts`
- Services: `.service.ts`
- Routes: `app.routes.ts`

### Common Commands
```bash
# Generate a new component
ng generate component component-name

# Generate a new service
ng generate service service-name

# Run unit tests
ng test

# Run build
ng build

# Lint the code
ng lint
```

---

## Browser Support

The application works on modern browsers:
- Chrome/Chromium (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)

### Enable JavaScript
Make sure JavaScript is enabled in your browser settings.

---

## Performance Tips

1. **Use Production Build**
   ```bash
   npm run build
   ```

2. **Clear Browser Cache**
   - Regularly clear cache during development

3. **Use Chrome DevTools**
   - Monitor network requests
   - Check for performance issues
   - Debug JavaScript

---

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Start server: `npm start`
3. ✅ Open browser: `http://localhost:4200`
4. ✅ Explore the application
5. ✅ Read `PROJECT_DOCUMENTATION.md` for detailed info
6. ✅ Read `QUICK_START.md` for usage guide

---

## Resources

- **Angular Documentation**: https://angular.io/docs
- **Angular CLI**: https://angular.io/cli
- **TypeScript**: https://www.typescriptlang.org/
- **RxJS**: https://rxjs.dev/
- **MDN Web Docs**: https://developer.mozilla.org/

---

## Getting Help

If you encounter issues:
1. Check the console for error messages (F12)
2. Review the troubleshooting section above
3. Refer to documentation files
4. Check the API response in Network tab
5. Search for similar issues online

---

## Project Completion

Once the installation is successful, you will have:
- ✅ Fully functional bus booking system
- ✅ Admin dashboard with CRUD operations
- ✅ Customer booking flow
- ✅ Interactive seat selection
- ✅ Form validation
- ✅ API integration
- ✅ Responsive design

**Happy coding!** 🚀
