import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Box,
  useTheme,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Home,
  Search,
  Favorite,
  AccountCircle,
} from "@mui/icons-material";

// Define the props interface
interface HeaderProps {
  navigateTo?: (route: string) => void;
  isAuthenticated?: boolean;
  onSignOut?: () => void;
}

const Header = ({
  navigateTo,
  isAuthenticated = false,
  onSignOut,
}: HeaderProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Function to handle navigation with smooth scrolling or routing
  const handleNavigation = (target: string) => {
    console.log(`Navigating to: ${target}`);

    // Close mobile drawer
    setMobileOpen(false);

    // Handle authentication-related navigation
    if (navigateTo) {
      if (target === "signin") {
        navigateTo("signin");
        return;
      }
      if (target === "register") {
        navigateTo("register");
        return;
      }
      if (target === "profile" && navigateTo) {
        navigateTo("profile");
        return;
      }
      if (target === "settings" && navigateTo) {
        navigateTo("settings");
        return;
      }
    }

    // For section navigation, scroll to the section
    if (target === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const element = document.getElementById(target);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const navItems = [
    { text: "Home", icon: <Home />, target: "home" },
    { text: "Properties", icon: <Search />, target: "properties" },
    { text: "Favorites", icon: <Favorite />, target: "testimonials" },
    { text: "Account", icon: <AccountCircle />, target: "footer" },
  ];

  const authItems = [
    { text: "Profile", icon: <AccountCircle />, target: "profile" },
    { text: "Settings", icon: <AccountCircle />, target: "settings" },
    { text: "My Properties", icon: <Search />, target: "properties" },
    { text: "Favorites", icon: <Favorite />, target: "testimonials" },
    { text: "Sign Out", icon: <AccountCircle />, target: "signout" },
  ];

  const handleSignOut = () => {
    if (onSignOut) {
      onSignOut();
    }
    handleNavigation("home");
  };

  const drawer = (
    <Box
      sx={{
        height: "100%",
        backgroundColor: "background.paper",
        color: "text.primary",
        width: 250,
        p: 2,
      }}
      role='presentation'>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
        <IconButton sx={{ color: "text.primary" }} onClick={handleDrawerToggle}>
          <MenuIcon />
        </IconButton>
      </Box>
      <Typography variant='h6' sx={{ mb: 3, textAlign: "center" }}>
        RealEstate
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem
            key={item.text}
            sx={{
              mb: 1,
              borderRadius: 1,
              "&:hover": {
                backgroundColor:
                  theme.palette.mode === "dark"
                    ? "rgba(255, 255, 255, 0.1)"
                    : "rgba(0, 0, 0, 0.04)",
              },
              cursor: "pointer",
            }}
            onClick={() => handleNavigation(item.target)}>
            <ListItemIcon
              sx={{
                color: "text.primary",
                minWidth: 40,
              }}>
              {item.icon}
            </ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>

      {!isAuthenticated ? (
        <Box sx={{ mt: 3 }}>
          <Button
            fullWidth
            variant='outlined'
            sx={{
              color: "text.primary",
              borderColor: "text.primary",
              mb: 1,
              "&:hover": {
                backgroundColor:
                  theme.palette.mode === "dark"
                    ? "rgba(255, 255, 255, 0.1)"
                    : "rgba(0, 0, 0, 0.04)",
                borderColor: "text.primary",
              },
            }}
            onClick={() => handleNavigation("signin")}>
            Sign In
          </Button>
          <Button
            fullWidth
            variant='contained'
            sx={{
              backgroundColor: "primary.main",
              color: "white",
              "&:hover": {
                backgroundColor: "primary.dark",
              },
            }}
            onClick={() => handleNavigation("register")}>
            Register
          </Button>
        </Box>
      ) : (
        <List>
          {authItems.map((item) => (
            <ListItem
              key={item.text}
              sx={
                item.target === "settings"
                  ? {
                      mb: 1,
                      borderRadius: 1,
                      backgroundColor:
                        theme.palette.mode === "dark"
                          ? "rgba(255, 255, 255, 0.2)"
                          : "rgba(0, 0, 0, 0.08)",
                      "&:hover": {
                        backgroundColor:
                          theme.palette.mode === "dark"
                            ? "rgba(255, 255, 255, 0.3)"
                            : "rgba(0, 0, 0, 0.12)",
                      },
                      cursor: "pointer",
                    }
                  : {
                      mb: 1,
                      borderRadius: 1,
                      "&:hover": {
                        backgroundColor:
                          theme.palette.mode === "dark"
                            ? "rgba(255, 255, 255, 0.1)"
                            : "rgba(0, 0, 0, 0.04)",
                      },
                      cursor: "pointer",
                    }
              }
              onClick={
                item.target === "signout"
                  ? handleSignOut
                  : () => handleNavigation(item.target)
              }>
              <ListItemIcon
                sx={{
                  color: "text.primary",
                  minWidth: 40,
                }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );

  return (
    <>
      <AppBar
        position='fixed'
        sx={{
          backgroundColor: "background.paper",
          boxShadow: 2,
          color: "text.primary",
          zIndex: 1200,
        }}>
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            py: { xs: 1, sm: 1.5 },
            px: { xs: 1, sm: 2 },
          }}>
          {/* Logo */}
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Box
              component='img'
              src='https://placehold.co/40x40/1976d2/ffffff?text=RE'
              alt='RealEstate Logo'
              sx={{
                width: { xs: 32, sm: 40 },
                height: { xs: 32, sm: 40 },
                borderRadius: 1,
                mr: { xs: 1, sm: 1.5 },
              }}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://placehold.co/40x40/1976d2/ffffff?text=RE";
              }}
            />
            <Typography
              variant='h6'
              sx={{
                fontWeight: "bold",
                color: "primary.main",
                fontSize: { xs: "1rem", sm: "1.25rem" },
              }}>
              Real<span style={{ color: "#4caf50" }}>Estate</span>
            </Typography>
          </Box>

          {/* Desktop Navigation */}
          <Box
            sx={{ display: { xs: "none", md: "flex" }, gap: { xs: 1, sm: 3 } }}>
            {navItems.map((item) => (
              <Button
                key={item.text}
                startIcon={item.icon}
                sx={{
                  color: "text.primary",
                  "&:hover": {
                    color: "primary.main",
                  },
                  fontSize: { xs: "0.75rem", sm: "0.875rem" },
                  minWidth: { xs: "auto", sm: "auto" },
                  padding: { xs: "4px 8px", sm: "6px 12px" },
                }}
                onClick={() => handleNavigation(item.target)}>
                {item.text}
              </Button>
            ))}

            {!isAuthenticated ? (
              <>
                <Button
                  variant='outlined'
                  sx={{
                    color: "primary.main",
                    borderColor: "primary.main",
                    "&:hover": {
                      borderColor: "primary.dark",
                    },
                    fontSize: { xs: "0.75rem", sm: "0.875rem" },
                    padding: { xs: "4px 8px", sm: "6px 12px" },
                    minWidth: { xs: "auto", sm: "auto" },
                  }}
                  onClick={() => handleNavigation("signin")}>
                  Sign In
                </Button>
                <Button
                  variant='contained'
                  sx={{
                    backgroundColor: "primary.main",
                    "&:hover": {
                      backgroundColor: "primary.dark",
                    },
                    fontSize: { xs: "0.75rem", sm: "0.875rem" },
                    padding: { xs: "4px 8px", sm: "6px 12px" },
                    minWidth: { xs: "auto", sm: "auto" },
                  }}
                  onClick={() => handleNavigation("register")}>
                  Register
                </Button>
              </>
            ) : (
              <>
                <Button
                  startIcon={<AccountCircle />}
                  sx={{
                    color: "text.primary",
                    "&:hover": {
                      color: "primary.main",
                    },
                    fontSize: { xs: "0.75rem", sm: "0.875rem" },
                    minWidth: { xs: "auto", sm: "auto" },
                    padding: { xs: "4px 8px", sm: "6px 12px" },
                  }}
                  onClick={() => handleNavigation("profile")}>
                  Profile
                </Button>
                <Button
                  startIcon={<AccountCircle />}
                  sx={{
                    color: "text.primary",
                    "&:hover": {
                      color: "primary.main",
                    },
                    fontSize: { xs: "0.75rem", sm: "0.875rem" },
                    minWidth: { xs: "auto", sm: "auto" },
                    padding: { xs: "4px 8px", sm: "6px 12px" },
                  }}
                  onClick={() => handleNavigation("settings")}>
                  Settings
                </Button>
                <Button
                  variant='outlined'
                  sx={{
                    color: "primary.main",
                    borderColor: "primary.main",
                    "&:hover": {
                      borderColor: "primary.dark",
                    },
                    fontSize: { xs: "0.75rem", sm: "0.875rem" },
                    padding: { xs: "4px 8px", sm: "6px 12px" },
                    minWidth: { xs: "auto", sm: "auto" },
                  }}
                  onClick={handleSignOut}>
                  Sign Out
                </Button>
              </>
            )}
          </Box>

          {/* Mobile menu button */}
          <IconButton
            color='inherit'
            aria-label='open drawer'
            edge='start'
            onClick={handleDrawerToggle}
            sx={{
              display: { md: "none" },
              color: "text.primary",
              padding: { xs: 0.5, sm: 1 },
            }}>
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer - Now opening from the right */}
      <Drawer
        variant='temporary'
        anchor='right'
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { md: "none" },
          "& .MuiDrawer-paper": {
            backgroundColor: "background.paper",
            color: "text.primary",
            width: 250,
            boxShadow:
              theme.palette.mode === "dark"
                ? "-2px 0 5px rgba(0,0,0,0.5)"
                : "-2px 0 5px rgba(0,0,0,0.3)",
          },
        }}
        transitionDuration={{ enter: 300, exit: 300 }}>
        {drawer}
      </Drawer>
    </>
  );
};

export default Header;
