import { useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import {
  CssBaseline,
  Box,
  Typography,
  IconButton,
  useTheme,
} from "@mui/material";
import { Settings as SettingsIcon } from "@mui/icons-material";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import PropertyListings from "./components/PropertyListings";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import SignIn from "./pages/SignIn";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

// Create theme based on selected mode
const createAppTheme = (mode: string) => {
  // Define color schemes for different themes
  const themes: Record<string, any> = {
    light: {
      primary: { main: "#1976d2" },
      secondary: { main: "#e57373" },
      background: { default: "#f5f5f5", paper: "#ffffff" },
      text: { primary: "#000000", secondary: "#555555" },
    },
    colorful: {
      primary: { main: "#ff5722" },
      secondary: { main: "#ffeb3b" },
      background: { default: "#fce4ec", paper: "#ffffff" },
      text: { primary: "#333333", secondary: "#666666" },
    },
    nature: {
      primary: { main: "#4caf50" },
      secondary: { main: "#ffc107" },
      background: { default: "#e8f5e9", paper: "#ffffff" },
      text: { primary: "#2e7d32", secondary: "#558b2f" },
    },
    ocean: {
      primary: { main: "#2196f3" },
      secondary: { main: "#00bcd4" },
      background: { default: "#e3f2fd", paper: "#ffffff" },
      text: { primary: "#0d47a1", secondary: "#1565c0" },
    },
    classic: {
      primary: { main: "#F2BFA4" },
      secondary: { main: "#D4A574" },
      background: { default: "#F5E7DE", paper: "#ffffff" },
      text: { primary: "#333333", secondary: "#666666" },
      divider: "rgba(0, 0, 0, 0.12)",
    },
  };

  const selectedTheme = themes[mode] || themes.light;

  return createTheme({
    palette: selectedTheme,
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontWeight: 700,
      },
      h2: {
        fontWeight: 600,
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: selectedTheme.background?.default,
          },
        },
      },
    },
  });
};

// Simple routing state
const AppRoutes = {
  HOME: "home",
  SIGNIN: "signin",
  REGISTER: "register",
  FORGOT_PASSWORD: "forgotpassword",
  PROFILE: "profile",
  SETTINGS: "settings",
};

function App() {
  const [currentRoute, setCurrentRoute] = useState(AppRoutes.HOME);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main St, New York, NY 10001",
  });
  const [themeMode, setThemeMode] = useState("classic");
  const theme = createAppTheme(themeMode);

  // Function to navigate to different routes
  const navigateTo = (route: string) => {
    setCurrentRoute(route);
  };

  // Function to handle sign in
  const handleSignIn = (userData?: any) => {
    setIsAuthenticated(true);
    if (userData) {
      setUserData(userData);
    }
    setCurrentRoute(AppRoutes.HOME);
  };

  // Function to handle sign out
  const handleSignOut = () => {
    setIsAuthenticated(false);
  };

  // Render the appropriate component based on the current route
  const renderCurrentPage = () => {
    switch (currentRoute) {
      case AppRoutes.SIGNIN:
        return (
          <SignIn
            onSignIn={handleSignIn}
            onNavigateToForgotPassword={() =>
              navigateTo(AppRoutes.FORGOT_PASSWORD)
            }
            onNavigateToRegister={() => navigateTo(AppRoutes.REGISTER)}
          />
        );
      case AppRoutes.REGISTER:
        return (
          <Register
            onRegister={handleSignIn}
            onNavigateToSignIn={() => navigateTo(AppRoutes.SIGNIN)}
          />
        );
      case AppRoutes.FORGOT_PASSWORD:
        return (
          <ForgotPassword
            onNavigateToSignIn={() => navigateTo(AppRoutes.SIGNIN)}
          />
        );
      case AppRoutes.PROFILE:
        return (
          <Profile
            userData={userData}
            onSignOut={handleSignOut}
            onNavigateToHome={() => navigateTo(AppRoutes.HOME)}
          />
        );
      case AppRoutes.SETTINGS:
        return (
          <Settings
            currentTheme={themeMode}
            onThemeChange={setThemeMode}
            onNavigateToHome={() => navigateTo(AppRoutes.HOME)}
          />
        );
      case AppRoutes.HOME:
      default:
        return (
          <>
            <HeroSection />
            <PropertyListings />
            <Features />
            <Testimonials />
          </>
        );
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        className='min-h-screen'
        sx={{
          backgroundColor: "background.default",
          color: "text.primary",
          position: "relative",
        }}>
        {currentRoute === AppRoutes.HOME && (
          <Header
            navigateTo={navigateTo}
            isAuthenticated={isAuthenticated}
            onSignOut={handleSignOut}
          />
        )}
        {renderCurrentPage()}
        {currentRoute === AppRoutes.HOME && <Footer />}

        {/* Fixed Settings Icon */}
        <IconButton
          onClick={() => navigateTo(AppRoutes.SETTINGS)}
          sx={{
            position: "fixed",
            bottom: { xs: 16, sm: 24 },
            right: { xs: 16, sm: 24 },
            backgroundColor: "background.paper",
            color: "primary.main",
            width: { xs: 28, sm: 36 },
            height: { xs: 28, sm: 36 },
            borderRadius: "50%",
            boxShadow: 3,
            zIndex: 1000,
            transition: "all 0.2s ease-in-out",
            "&:hover": {
              backgroundColor: "background.paper",
              transform: "scale(1.1)",
              boxShadow: 6,
            },
            "&:active": {
              transform: "scale(1.05)",
            },
            cursor: "pointer",
          }}>
          <SettingsIcon sx={{ fontSize: { xs: 24, sm: 28 } }} />
        </IconButton>
      </Box>
    </ThemeProvider>
  );
}

export default App;
