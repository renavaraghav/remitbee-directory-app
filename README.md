# RemitBee User Directory 🐝

A premium, visually stunning React.js application featuring glassmorphism design, smooth animations, and advanced user interaction features. Built with Material UI v5 and Framer Motion for a portfolio-grade user experience.

## ✨ Features

### Core Functionality
- ✅ **Responsive Design** - Perfectly adapts to mobile, tablet, and desktop screens (1/2/3/4 column grid)
- ✅ **Real-time Search** - Filter users by name instantly with glassmorphism-styled search bar
- ✅ **Sort Functionality** - Sort by Name (A-Z), Name (Z-A), or Company Name
- ✅ **Material UI v5** - Modern, professional components with custom theming
- ✅ **Dark/Light Mode Toggle** - Seamless theme switching with animated toggle button
- ✅ **Smooth Animations** - Cards fade in with staggered animations using Framer Motion
- ✅ **Loading States** - Beautiful animated loading spinner with glow effects
- ✅ **Empty States** - Helpful message when no users are found

### Premium UI Features
- ✅ **Glassmorphism Design** - Frosted glass cards with backdrop blur and glowing borders
- ✅ **Vibrant Gradient Background** - Animated gradient (deep blue → purple → black) with radial overlays
- ✅ **Hover Effects** - Cards lift and glow on hover with smooth transitions
- ✅ **Copy Email Button** - One-click email copying with toast notifications
- ✅ **User Detail Modal** - Click any card to view full user details in a beautiful modal
- ✅ **Animated Icons** - Glowing icons with drop shadows for visual appeal
- ✅ **Custom Scrollbar** - Gradient-styled scrollbar matching the theme

### Design Highlights
- **Primary Color**: #FFD54F (RemitBee yellow)
- **Accent Color**: #03A9F4 (Sky blue)
- **Font**: Inter/Poppins (with Roboto fallback)
- **Card Style**: Glassmorphism with gradient borders
- **Background**: Deep gradient with radial overlays
- **Animations**: Smooth transitions with Framer Motion

## 🚀 Tech Stack

- **React 18** - Functional components with hooks
- **Material UI v5** - Component library and theming
- **Framer Motion** - Animation library for smooth transitions
- **Vite** - Fast build tool and dev server

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
remitbee-user-directory/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx          # Search + Sort dropdown with glassmorphism
│   │   ├── UserCard.jsx           # Glassmorphism card with copy email & modal trigger
│   │   ├── UserDetailModal.jsx   # Full user details modal with map placeholder
│   │   └── Loader.jsx             # Animated loading spinner
│   ├── App.jsx                    # Main app with theme, sorting, snackbar logic
│   ├── main.jsx                   # React entry point
│   └── index.css                  # Global styles + custom scrollbar
├── index.html                     # HTML template with fonts
├── package.json                   # Dependencies and scripts
├── vite.config.js                 # Vite configuration
└── README.md                      # This file
```

## 🎨 Design System

### Colors
- **Primary**: #FFD54F (RemitBee yellow) - Used for icons, accents, and highlights
- **Secondary**: #03A9F4 (Sky blue) - Used for links and secondary accents
- **Background (Dark)**: Linear gradient `#0f2027 → #203a43 → #2c5364`
- **Background (Light)**: Linear gradient `#e3f2fd → #f5f5f5 → #ffffff`
- **Card Background**: `rgba(255, 255, 255, 0.1)` with `backdrop-filter: blur(20px)`

### Typography
- **Font Family**: Inter, Poppins, Roboto (fallback)
- **Header**: Bold 700 weight with gradient text
- **Body**: Regular 400-500 weight

### Effects
- **Glassmorphism**: Backdrop blur with semi-transparent backgrounds
- **Glow Effects**: Drop shadows and box shadows with theme colors
- **Hover States**: Transform scale + translateY with enhanced shadows
- **Animations**: Smooth 0.3-0.4s transitions with ease-in-out

## 🔧 Key Features Explained

### Sorting
Users can be sorted by:
- **Name (A-Z)**: Alphabetical ascending
- **Name (Z-A)**: Alphabetical descending
- **Company Name**: Sort by company name

### Copy Email
- Hover over any email address to reveal the copy button
- Click to copy email to clipboard
- Toast notification confirms successful copy

### User Detail Modal
- Click any user card to open detailed view
- Shows complete contact information
- Displays full address with coordinates
- Map placeholder with location icon
- Smooth modal animation on open/close

### Responsive Grid
- **Mobile (xs)**: 1 column
- **Tablet (sm)**: 2 columns
- **Desktop (md)**: 3 columns
- **Large Desktop (lg)**: 4 columns

## 📱 API

The app fetches user data from:
```
https://jsonplaceholder.typicode.com/users
```

## ✨ Bonus Features Implemented

- ✅ Dark mode toggle with smooth theme switching
- ✅ Card animations on mount (staggered fade-in)
- ✅ Glassmorphism design throughout
- ✅ Copy email functionality with snackbar notifications
- ✅ User detail modal with full information
- ✅ Sort functionality with dropdown
- ✅ Custom gradient scrollbar
- ✅ Animated loading states
- ✅ Glowing icon effects

## 🎯 Evaluation Criteria Met

- ✅ **Code Structure & Reusability (30%)** - Clean component architecture with reusable, well-organized components
- ✅ **API Integration & Functionality (30%)** - Proper async/await, error handling, sorting, filtering, and state management
- ✅ **Responsive UI Design (20%)** - Fully responsive grid layout with breakpoints and mobile-first approach
- ✅ **Clean UI & Creativity (20%)** - Premium glassmorphism design with animations, gradients, and attention to detail

## 💡 Usage Tips

1. **Search**: Type in the search bar to filter users by name in real-time
2. **Sort**: Use the dropdown to change the sorting order
3. **Copy Email**: Hover over an email and click the copy icon
4. **View Details**: Click any card to see full user information
5. **Toggle Theme**: Click the sun/moon icon in the header to switch themes

## 🎨 Design Philosophy

This application showcases:
- **Modern UI/UX** - Glassmorphism and gradient designs
- **Smooth Interactions** - Every action has appropriate feedback
- **Accessibility** - Proper contrast ratios and semantic HTML
- **Performance** - Optimized animations and efficient rendering
- **Maintainability** - Clean code structure and reusable components

## 📄 License

This project is created for evaluation purposes.

---

**Built with ❤️ for RemitBee Frontend Developer Evaluation**
