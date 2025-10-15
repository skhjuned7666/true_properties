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
  Card,
  CardContent,
  Snackbar,
  Alert,
} from "@mui/material";
import { Search, Home, LocationOn, AttachMoney } from "@mui/icons-material";
import { propertyService } from "../services/propertyService";

const HeroSection = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [searchParams, setSearchParams] = useState({
    location: "",
    propertyType: "any",
    minPrice: "",
    maxPrice: "",
    bedrooms: "any",
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleSearch = async () => {
    try {
      // Example of how to use the search API
      const results = await propertyService.searchProperties(searchParams);
      console.log("Search results:", results);
      setSnackbar({
        open: true,
        message: `Found ${results.length} properties matching your search! Check the console for details.`,
        severity: "success",
      });
      // In a real implementation, you would navigate to search results page
      // or update the property listings with the search results
    } catch (error: any) {
      console.error("Search error:", error);
      setSnackbar({
        open: true,
        message: `Search failed: ${
          error.response?.data?.errors?.[0] ||
          error.message ||
          "Please try again."
        }`,
        severity: "error",
      });
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setSearchParams((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <Box
      id='home'
      sx={{
        py: { xs: 4, sm: 6, md: 20 },
        px: { xs: 2, sm: 3, md: 4 },
        backgroundColor: "background.default",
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
              Find Your Perfect{" "}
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
              Discover dream properties tailored to your lifestyle and budget
            </Typography>

            {/* Search Card */}
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: 4,
                mb: { xs: 3, sm: 4 },
                backgroundColor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
              }}>
              <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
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
                      value={searchParams.location}
                      onChange={(e) =>
                        handleInputChange("location", e.target.value)
                      }
                      InputProps={{
                        startAdornment: (
                          <LocationOn sx={{ mr: 1, color: "primary.main" }} />
                        ),
                      }}
                    />
                  </Box>
                  <Box
                    sx={{
                      flex: { sm: "1 1 200px" },
                      minWidth: { xs: "100%", sm: 150 },
                    }}>
                    <FormControl fullWidth size={isMobile ? "small" : "medium"}>
                      <InputLabel>Property Type</InputLabel>
                      <Select
                        label='Property Type'
                        value={searchParams.propertyType}
                        onChange={(e) =>
                          handleInputChange(
                            "propertyType",
                            e.target.value as string
                          )
                        }>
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
                      onClick={handleSearch}
                      sx={{
                        height: "100%",
                        backgroundColor: "primary.main",
                        color: "white",
                        "&:hover": {
                          backgroundColor: "primary.dark",
                          boxShadow: 2,
                        },
                        fontWeight: "bold",
                        fontSize: { xs: "0.875rem", sm: "1rem" },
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
                    <TextField
                      fullWidth
                      label='Min Price'
                      placeholder='$0'
                      variant='outlined'
                      size={isMobile ? "small" : "medium"}
                      value={searchParams.minPrice}
                      onChange={(e) =>
                        handleInputChange("minPrice", e.target.value)
                      }
                      InputProps={{
                        startAdornment: (
                          <AttachMoney sx={{ mr: 1, color: "primary.main" }} />
                        ),
                      }}
                    />
                  </Box>
                  <Box
                    sx={{
                      flex: { sm: "1 1 200px" },
                      minWidth: { xs: "100%", sm: 150 },
                    }}>
                    <TextField
                      fullWidth
                      label='Max Price'
                      placeholder='Any'
                      variant='outlined'
                      size={isMobile ? "small" : "medium"}
                      value={searchParams.maxPrice}
                      onChange={(e) =>
                        handleInputChange("maxPrice", e.target.value)
                      }
                      InputProps={{
                        startAdornment: (
                          <AttachMoney sx={{ mr: 1, color: "primary.main" }} />
                        ),
                      }}
                    />
                  </Box>
                  <Box
                    sx={{
                      flex: { sm: "1 1 150px" },
                      minWidth: { xs: "100%", sm: 120 },
                    }}>
                    <FormControl fullWidth size={isMobile ? "small" : "medium"}>
                      <InputLabel>Bedrooms</InputLabel>
                      <Select
                        label='Bedrooms'
                        value={searchParams.bedrooms}
                        onChange={(e) =>
                          handleInputChange(
                            "bedrooms",
                            e.target.value as string
                          )
                        }>
                        <MenuItem value='any'>Any</MenuItem>
                        <MenuItem value='1'>1</MenuItem>
                        <MenuItem value='2'>2</MenuItem>
                        <MenuItem value='3'>3</MenuItem>
                        <MenuItem value='4+'>4+</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                </Box>
              </CardContent>
            </Card>

            {/* Stats */}
            <Box
              sx={{
                display: "flex",
                gap: { xs: 1, sm: 2 },
                flexDirection: { xs: "column", sm: "row" },
              }}>
              <Box
                sx={{
                  flex: 1,
                  textAlign: { xs: "center", sm: "left" },
                  p: 2,
                  backgroundColor: "background.paper",
                  borderRadius: 2,
                  boxShadow: 1,
                  border: "1px solid",
                  borderColor: "divider",
                }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: { xs: "center", sm: "flex-start" },
                  }}>
                  <Home
                    sx={{ color: "primary.main", mr: 1, fontSize: "1.5rem" }}
                  />
                  <Box>
                    <Typography
                      variant='h4'
                      sx={{
                        fontWeight: "bold",
                        color: "text.primary",
                        fontSize: { xs: "1.5rem", sm: "2rem" },
                      }}>
                      12K+
                    </Typography>
                    <Typography
                      sx={{
                        color: "text.secondary",
                        fontSize: { xs: "0.875rem", sm: "1rem" },
                      }}>
                      Properties
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Box
                sx={{
                  flex: 1,
                  textAlign: { xs: "center", sm: "left" },
                  p: 2,
                  backgroundColor: "background.paper",
                  borderRadius: 2,
                  boxShadow: 1,
                  border: "1px solid",
                  borderColor: "divider",
                }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: { xs: "center", sm: "flex-start" },
                  }}>
                  <Box
                    sx={{
                      backgroundColor: "primary.main",
                      borderRadius: "50%",
                      p: 1,
                      mr: 1,
                    }}>
                    <Home sx={{ color: "white", fontSize: "1rem" }} />
                  </Box>
                  <Box>
                    <Typography
                      variant='h4'
                      sx={{
                        fontWeight: "bold",
                        color: "text.primary",
                        fontSize: { xs: "1.5rem", sm: "2rem" },
                      }}>
                      8K+
                    </Typography>
                    <Typography
                      sx={{
                        color: "text.secondary",
                        fontSize: { xs: "0.875rem", sm: "1rem" },
                      }}>
                      Happy Clients
                    </Typography>
                  </Box>
                </Box>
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
            <Box
              sx={{
                position: "relative",
                borderRadius: 3,
                overflow: "hidden",
                boxShadow: 4,
              }}>
              <Box
                component='img'
                src='https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=500&q=80'
                alt='Luxury House'
                sx={{
                  width: "100%",
                  height: { xs: 300, sm: 400, md: 500 },
                  objectFit: "cover",
                }}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src =
                    "https://placehold.co/600x500/F5E7DE/333333?text=Modern+House";
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: { xs: 16, sm: 24, md: 32 },
                  left: { xs: 16, sm: 24, md: 32 },
                  right: { xs: 16, sm: 24, md: 32 },
                  backgroundColor: "background.paper",
                  borderRadius: 2,
                  boxShadow: 3,
                  p: { xs: 1.5, sm: 2 },
                }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Box
                    sx={{
                      backgroundColor: "primary.main",
                      borderRadius: "50%",
                      p: { xs: 0.5, sm: 1 },
                      mr: { xs: 1, sm: 2 },
                    }}>
                    <Home
                      sx={{
                        color: "white",
                        fontSize: { xs: "1.5rem", sm: "2rem" },
                      }}
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        fontSize: { xs: "0.875rem", sm: "1rem" },
                        color: "text.primary",
                      }}>
                      Modern Family Home
                    </Typography>
                    <Typography
                      sx={{
                        color: "text.secondary",
                        fontSize: { xs: "0.75rem", sm: "0.875rem" },
                        mt: 0.5,
                      }}>
                      California, USA
                    </Typography>
                  </Box>
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      color: "primary.main",
                      fontSize: { xs: "1rem", sm: "1.25rem" },
                    }}>
                    $1.2M
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Snackbar for search feedback */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}>
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity as any}
          sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default HeroSection;
