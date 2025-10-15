import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  IconButton,
  Tooltip,
} from "@mui/material";
import {
  Brightness4,
  Brightness7,
  ColorLens,
  Home,
  Settings as SettingsIcon,
} from "@mui/icons-material";

const Settings = ({
  currentTheme,
  onThemeChange,
  onNavigateToHome,
}: {
  currentTheme: string;
  onThemeChange: (theme: string) => void;
  onNavigateToHome?: () => void;
}) => {
  const [selectedTheme, setSelectedTheme] = useState(currentTheme);

  const handleThemeChange = (theme: string) => {
    setSelectedTheme(theme);
    onThemeChange(theme);
  };

  const themeOptions = [
    {
      value: "light",
      label: "Light",
      description: "Clean and bright interface",
    },
    {
      value: "colorful",
      label: "Colorful",
      description: "Vibrant colors for a lively experience",
    },
    {
      value: "nature",
      label: "Nature",
      description: "Earth tones inspired by nature",
    },
    {
      value: "ocean",
      label: "Ocean",
      description: "Calm blues and teals reminiscent of the sea",
    },
    {
      value: "classic",
      label: "Classic",
      description: "Warm and elegant color scheme",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", py: 4, position: "relative" }}>
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 4,
            flexWrap: "wrap",
            gap: 2,
          }}>
          <Typography
            variant='h4'
            sx={{ fontWeight: "bold", color: "primary.main" }}>
            Settings
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            {onNavigateToHome && (
              <Button
                variant='outlined'
                startIcon={<Home />}
                onClick={onNavigateToHome}
                sx={{
                  borderColor: "primary.main",
                  color: "primary.main",
                  "&:hover": {
                    backgroundColor: "primary.main",
                    color: "white",
                  },
                }}>
                Back to Home
              </Button>
            )}
          </Box>
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {/* Theme Settings Section */}
          <Box sx={{ flex: "1 1 300px", minWidth: 300 }}>
            <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    mb: 3,
                  }}>
                  <ColorLens sx={{ mr: 1, color: "primary.main" }} />
                  <Typography variant='h6' sx={{ fontWeight: "bold" }}>
                    Theme Settings
                  </Typography>
                </Box>

                <Typography
                  variant='body2'
                  color='text.secondary'
                  sx={{ mb: 3 }}>
                  Customize the appearance of the website
                </Typography>

                <FormControl fullWidth sx={{ mb: 3 }}>
                  <InputLabel>Select Theme</InputLabel>
                  <Select
                    value={selectedTheme}
                    label='Select Theme'
                    onChange={(e) =>
                      handleThemeChange(e.target.value as string)
                    }>
                    {themeOptions.map((theme) => (
                      <MenuItem key={theme.value} value={theme.value}>
                        {theme.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Box sx={{ mb: 3 }}>
                  <Typography
                    variant='subtitle1'
                    sx={{ fontWeight: "bold", mb: 2 }}>
                    Theme Preview
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 2,
                      justifyContent: "center",
                    }}>
                    {themeOptions.map((theme) => (
                      <Tooltip key={theme.value} title={theme.description}>
                        <Card
                          sx={{
                            width: 100,
                            height: 100,
                            cursor: "pointer",
                            border:
                              selectedTheme === theme.value
                                ? "2px solid primary.main"
                                : "1px solid grey.300",
                            backgroundColor:
                              theme.value === "light"
                                ? "#ffffff"
                                : theme.value === "colorful"
                                ? "#ff9800"
                                : theme.value === "nature"
                                ? "#8bc34a"
                                : theme.value === "ocean"
                                ? "#2196f3"
                                : "#F5E7DE",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            "&:hover": {
                              transform: "scale(1.05)",
                              transition: "transform 0.2s",
                            },
                          }}
                          onClick={() => handleThemeChange(theme.value)}>
                          <Typography
                            variant='body2'
                            sx={{
                              color:
                                theme.value === "ocean" ? "white" : "black",
                              fontWeight: "bold",
                              textAlign: "center",
                            }}>
                            {theme.label}
                          </Typography>
                        </Card>
                      </Tooltip>
                    ))}
                  </Box>
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box>
                  <Typography
                    variant='subtitle1'
                    sx={{ fontWeight: "bold", mb: 2 }}>
                    Theme Details
                  </Typography>
                  {themeOptions.map(
                    (theme) =>
                      selectedTheme === theme.value && (
                        <Box key={theme.value}>
                          <Typography variant='h6'>
                            {theme.label} Theme
                          </Typography>
                          <Typography variant='body2' color='text.secondary'>
                            {theme.description}
                          </Typography>
                        </Box>
                      )
                  )}
                </Box>
              </CardContent>
            </Card>
          </Box>

          {/* Additional Settings Section */}
          <Box sx={{ flex: "2 1 600px", minWidth: 300 }}>
            <Card sx={{ borderRadius: 2, boxShadow: 3, mb: 4 }}>
              <CardContent>
                <Typography variant='h6' sx={{ fontWeight: "bold", mb: 3 }}>
                  Display Preferences
                </Typography>
                <Typography
                  variant='body2'
                  color='text.secondary'
                  sx={{ mb: 3 }}>
                  Customize how information is displayed throughout the website
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 2,
                    mb: 3,
                  }}>
                  <Button
                    variant='outlined'
                    startIcon={
                      selectedTheme === "classic" ||
                      selectedTheme === "nature" ||
                      selectedTheme === "ocean" ? (
                        <Brightness7 />
                      ) : (
                        <Brightness4 />
                      )
                    }>
                    Toggle Theme
                  </Button>
                </Box>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
              <CardContent>
                <Typography variant='h6' sx={{ fontWeight: "bold", mb: 3 }}>
                  Accessibility
                </Typography>
                <Typography
                  variant='body2'
                  color='text.secondary'
                  sx={{ mb: 3 }}>
                  Adjust settings to improve website accessibility
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                  <Button variant='outlined'>High Contrast</Button>
                  <Button variant='outlined'>Larger Text</Button>
                  <Button variant='outlined'>Reduced Motion</Button>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>

      {/* Fixed Settings Icon */}
      <IconButton
        onClick={() => {
          // Navigate to settings page
          window.location.hash = "#/settings";
          window.location.reload();
        }}
        sx={{
          position: "fixed",
          bottom: { xs: 16, sm: 24 },
          right: { xs: 16, sm: 24 },
          backgroundColor: "background.paper",
          color: "primary.main",
          width: { xs: 48, sm: 56 },
          height: { xs: 48, sm: 56 },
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
  );
};

export default Settings;
