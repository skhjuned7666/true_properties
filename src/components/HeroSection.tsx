import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Search } from "@mui/icons-material";

const HeroSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Define gradient colors based on theme mode
  const getGradient = () => {
    if (theme.palette.mode === "dark") {
      return {
        xs: "linear-gradient(to bottom, #0d47a1, #4a148c)",
        md: "linear-gradient(to right, #0d47a1, #4a148c)",
      };
    }
    return {
      xs: "linear-gradient(to bottom, #e3f2fd, #f3e5f5)",
      md: "linear-gradient(to right, #e3f2fd, #f3e5f5)",
    };
  };

  return (
    <Box
      id='home'
      sx={{
        background: getGradient(),
        py: { xs: 4, sm: 6, md: 8 },
        px: { xs: 2, sm: 3, md: 4 },
      }}>
      <Box sx={{ maxWidth: "xl", mx: "auto" }}>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: { xs: 4, sm: 5, md: 6 },
            alignItems: "center",
            flexDirection: { xs: "column", md: "row" },
          }}>
          {/* Text Content */}
          <Box
            sx={{
              flex: { md: "1 1 500px" },
              minWidth: { xs: "100%", md: 300 },
              order: { xs: 2, md: 1 },
            }}>
            <Typography
              variant='h1'
              sx={{
                fontSize: { xs: "1.75rem", sm: "2.5rem", md: "3rem" },
                fontWeight: "bold",
                color: "text.primary",
                mb: { xs: 2, sm: 3 },
                textAlign: { xs: "center", md: "left" },
              }}>
              Find Your Dream{" "}
              <Box component='span' sx={{ color: "primary.main" }}>
                Home
              </Box>
            </Typography>
            <Typography
              variant='h2'
              sx={{
                fontSize: { xs: "1rem", sm: "1.25rem", md: "1.5rem" },
                color: "text.secondary",
                mb: { xs: 3, sm: 4 },
                textAlign: { xs: "center", md: "left" },
              }}>
              Discover the perfect property that matches your lifestyle and
              budget
            </Typography>

            {/* Search Form */}
            <Box
              sx={{
                backgroundColor: "background.paper",
                borderRadius: 2,
                boxShadow: 3,
                p: { xs: 2, sm: 3 },
                mb: { xs: 3, sm: 4 },
              }}>
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: { xs: 1.5, sm: 2 },
                  flexDirection: { xs: "column", sm: "row" },
                }}>
                <Box
                  sx={{
                    flex: { sm: "1 1 300px" },
                    minWidth: { xs: "100%", sm: 200 },
                  }}>
                  <TextField
                    fullWidth
                    label='Location'
                    placeholder='City, neighborhood, or address'
                    variant='outlined'
                    size={isMobile ? "small" : "medium"}
                  />
                </Box>
                <Box
                  sx={{
                    flex: { sm: "1 1 200px" },
                    minWidth: { xs: "100%", sm: 150 },
                  }}>
                  <FormControl fullWidth size={isMobile ? "small" : "medium"}>
                    <InputLabel>Property Type</InputLabel>
                    <Select label='Property Type' defaultValue='any'>
                      <MenuItem value='any'>Any Type</MenuItem>
                      <MenuItem value='house'>House</MenuItem>
                      <MenuItem value='apartment'>Apartment</MenuItem>
                      <MenuItem value='condo'>Condo</MenuItem>
                      <MenuItem value='townhouse'>Townhouse</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
                <Box
                  sx={{
                    flex: { sm: "1 1 150px" },
                    minWidth: { xs: "100%", sm: 120 },
                  }}>
                  <Button
                    fullWidth
                    variant='contained'
                    startIcon={<Search />}
                    sx={{
                      height: "100%",
                      backgroundColor: "primary.main",
                      "&:hover": {
                        backgroundColor: "primary.dark",
                      },
                    }}
                    size={isMobile ? "small" : "medium"}>
                    Search
                  </Button>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: { xs: 1.5, sm: 2 },
                  mt: { xs: 1.5, sm: 2 },
                  flexDirection: { xs: "column", sm: "row" },
                }}>
                <Box
                  sx={{
                    flex: { sm: "1 1 200px" },
                    minWidth: { xs: "100%", sm: 150 },
                  }}>
                  <FormControl fullWidth size={isMobile ? "small" : "medium"}>
                    <InputLabel>Price Range</InputLabel>
                    <Select label='Price Range' defaultValue='any'>
                      <MenuItem value='any'>Any Price</MenuItem>
                      <MenuItem value='0-100k'>$0 - $100,000</MenuItem>
                      <MenuItem value='100k-300k'>$100,000 - $300,000</MenuItem>
                      <MenuItem value='300k-500k'>$300,000 - $500,000</MenuItem>
                      <MenuItem value='500k+'>$500,000+</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
                <Box
                  sx={{
                    flex: { sm: "1 1 150px" },
                    minWidth: { xs: "100%", sm: 120 },
                  }}>
                  <FormControl fullWidth size={isMobile ? "small" : "medium"}>
                    <InputLabel>Bedrooms</InputLabel>
                    <Select label='Bedrooms' defaultValue='any'>
                      <MenuItem value='any'>Any</MenuItem>
                      <MenuItem value='1'>1</MenuItem>
                      <MenuItem value='2'>2</MenuItem>
                      <MenuItem value='3'>3</MenuItem>
                      <MenuItem value='4+'>4+</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
                <Box
                  sx={{
                    flex: { sm: "1 1 150px" },
                    minWidth: { xs: "100%", sm: 120 },
                  }}>
                  <FormControl fullWidth size={isMobile ? "small" : "medium"}>
                    <InputLabel>Bathrooms</InputLabel>
                    <Select label='Bathrooms' defaultValue='any'>
                      <MenuItem value='any'>Any</MenuItem>
                      <MenuItem value='1'>1</MenuItem>
                      <MenuItem value='2'>2</MenuItem>
                      <MenuItem value='3'>3</MenuItem>
                      <MenuItem value='4+'>4+</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Box>
            </Box>

            {/* Stats */}
            <Box
              sx={{
                display: "flex",
                gap: { xs: 1, sm: 2 },
                flexDirection: { xs: "column", sm: "row" },
              }}>
              <Box sx={{ flex: 1, textAlign: { xs: "center", sm: "left" } }}>
                <Typography
                  variant='h4'
                  sx={{
                    fontWeight: "bold",
                    color: "text.primary",
                    fontSize: { xs: "1.5rem", sm: "2rem" },
                  }}>
                  10K+
                </Typography>
                <Typography
                  sx={{
                    color: "text.secondary",
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}>
                  Properties
                </Typography>
              </Box>
              <Box sx={{ flex: 1, textAlign: { xs: "center", sm: "left" } }}>
                <Typography
                  variant='h4'
                  sx={{
                    fontWeight: "bold",
                    color: "text.primary",
                    fontSize: { xs: "1.5rem", sm: "2rem" },
                  }}>
                  5K+
                </Typography>
                <Typography
                  sx={{
                    color: "text.secondary",
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}>
                  Happy Clients
                </Typography>
              </Box>
              <Box sx={{ flex: 1, textAlign: { xs: "center", sm: "left" } }}>
                <Typography
                  variant='h4'
                  sx={{
                    fontWeight: "bold",
                    color: "text.primary",
                    fontSize: { xs: "1.5rem", sm: "2rem" },
                  }}>
                  50+
                </Typography>
                <Typography
                  sx={{
                    color: "text.secondary",
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}>
                  Agents
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Image */}
          <Box
            sx={{
              flex: { md: "1 1 500px" },
              minWidth: { xs: "100%", md: 300 },
              display: "block",
              order: { xs: 1, md: 2 },
            }}>
            <Box sx={{ position: "relative" }}>
              <Box
                component='img'
                src='https://picsum.photos/seed/realestate/600/400'
                alt='Luxury House'
                sx={{
                  width: "100%",
                  height: { xs: 250, sm: 300, md: 384 },
                  objectFit: "cover",
                  borderRadius: 2,
                  boxShadow: 3,
                }}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src =
                    "https://placehold.co/600x400/cccccc/969696?text=Hero+Image";
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: { xs: -16, sm: -20, md: -24 },
                  left: { xs: "50%", md: -24 },
                  transform: { xs: "translateX(-50%)", md: "none" },
                  backgroundColor: "background.paper",
                  borderRadius: 2,
                  boxShadow: 3,
                  p: { xs: 1.5, sm: 2 },
                  width: { xs: 200, sm: 220, md: 256 },
                  textAlign: "left",
                }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Box
                    sx={{
                      backgroundColor: "success.light",
                      borderRadius: "50%",
                      p: { xs: 0.5, sm: 1 },
                      mr: { xs: 1, sm: 2 },
                    }}>
                    <Box
                      component='img'
                      src='https://picsum.photos/seed/villa/100/100'
                      alt='Luxury Villa'
                      sx={{
                        width: { xs: 48, sm: 64 },
                        height: { xs: 48, sm: 64 },
                        objectFit: "cover",
                        borderRadius: 1,
                      }}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src =
                          "https://placehold.co/100x100/cccccc/969696?text=Villa";
                      }}
                    />
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontWeight: "semibold",
                        fontSize: { xs: "0.875rem", sm: "1rem" },
                      }}>
                      Luxury Villa
                    </Typography>
                    <Typography
                      sx={{
                        color: "text.secondary",
                        fontSize: { xs: "0.75rem", sm: "0.875rem" },
                        mt: 0.5,
                      }}>
                      California, USA
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        color: "primary.main",
                        fontSize: { xs: "1rem", sm: "1.25rem" },
                        mt: 0.5,
                      }}>
                      $1.2M
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default HeroSection;
