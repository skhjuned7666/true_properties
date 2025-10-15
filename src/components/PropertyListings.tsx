import {
  Typography,
  Button,
  Chip,
  Box,
  Card,
  CardContent,
} from "@mui/material";
import { Favorite, Bathtub, Bed, SquareFoot } from "@mui/icons-material";

// Mock property data
const properties = [
  {
    id: 1,
    title: "Modern Apartment",
    location: "New York, NY",
    price: "$450,000",
    type: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: "1200 sqft",
    isFeatured: true,
  },
  {
    id: 2,
    title: "Luxury Villa",
    location: "Los Angeles, CA",
    price: "$1,200,000",
    type: "Villa",
    bedrooms: 4,
    bathrooms: 3,
    area: "3500 sqft",
    isFeatured: true,
  },
  {
    id: 3,
    title: "Cozy Cottage",
    location: "Austin, TX",
    price: "$320,000",
    type: "Cottage",
    bedrooms: 3,
    bathrooms: 2,
    area: "1800 sqft",
    isFeatured: false,
  },
  {
    id: 4,
    title: "Downtown Loft",
    location: "Chicago, IL",
    price: "$650,000",
    type: "Loft",
    bedrooms: 1,
    bathrooms: 1,
    area: "900 sqft",
    isFeatured: false,
  },
  {
    id: 5,
    title: "Suburban House",
    location: "Miami, FL",
    price: "$780,000",
    type: "House",
    bedrooms: 3,
    bathrooms: 2,
    area: "2200 sqft",
    isFeatured: true,
  },
  {
    id: 6,
    title: "Waterfront Condo",
    location: "Seattle, WA",
    price: "$950,000",
    type: "Condo",
    bedrooms: 2,
    bathrooms: 2,
    area: "1500 sqft",
    isFeatured: false,
  },
];

// Function to generate image URLs based on property type
const getPropertyImageUrl = (property: any) => {
  // Using Picsum.photos as a more reliable alternative to Unsplash for testing
  const seed = property.id * 100;
  return `https://picsum.photos/seed/${seed}/600/400`;
};

const PropertyListings = () => {
  return (
    <Box
      id='properties'
      sx={{
        py: { xs: 6, sm: 7, md: 8 },
        px: { xs: 2, sm: 3, md: 4 },
        backgroundColor: "background.default",
      }}>
      <Box sx={{ maxWidth: "xl", mx: "auto" }}>
        {/* Section Header */}
        <Box sx={{ textAlign: "center", mb: { xs: 4, sm: 5, md: 6 } }}>
          <Chip
            label='Properties'
            sx={{
              mb: { xs: 1.5, sm: 2 },
              backgroundColor: "primary.light",
              color: "primary.dark",
              fontSize: { xs: "0.75rem", sm: "0.875rem" },
            }}
          />
          <Typography
            variant='h2'
            sx={{
              fontSize: { xs: "1.75rem", sm: "2.25rem", md: "2.5rem" },
              fontWeight: "bold",
              color: "text.primary",
              mb: { xs: 1.5, sm: 2 },
            }}>
            Featured Properties
          </Typography>
          <Typography
            sx={{
              color: "text.secondary",
              maxWidth: "md",
              mx: "auto",
              fontSize: { xs: "0.875rem", sm: "1rem" },
            }}>
            Discover our handpicked selection of premium properties that offer
            the perfect blend of comfort, style, and value.
          </Typography>
        </Box>

        {/* Property Filters */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: { xs: 0.5, sm: 1 },
            mb: { xs: 4, sm: 5, md: 6 },
            px: { xs: 1, sm: 2 },
          }}>
          <Button
            variant='outlined'
            sx={{
              borderColor: "primary.main",
              color: "primary.main",
              fontSize: { xs: "0.75rem", sm: "0.875rem" },
              padding: { xs: "4px 8px", sm: "6px 12px" },
              minWidth: { xs: "auto", sm: "auto" },
            }}>
            All Properties
          </Button>
          <Button
            variant='outlined'
            sx={{
              color: "text.primary",
              "&:hover": { color: "primary.main" },
              fontSize: { xs: "0.75rem", sm: "0.875rem" },
              padding: { xs: "4px 8px", sm: "6px 12px" },
              minWidth: { xs: "auto", sm: "auto" },
            }}>
            Houses
          </Button>
          <Button
            variant='outlined'
            sx={{
              color: "text.primary",
              "&:hover": { color: "primary.main" },
              fontSize: { xs: "0.75rem", sm: "0.875rem" },
              padding: { xs: "4px 8px", sm: "6px 12px" },
              minWidth: { xs: "auto", sm: "auto" },
            }}>
            Apartments
          </Button>
          <Button
            variant='outlined'
            sx={{
              color: "text.primary",
              "&:hover": { color: "primary.main" },
              fontSize: { xs: "0.75rem", sm: "0.875rem" },
              padding: { xs: "4px 8px", sm: "6px 12px" },
              minWidth: { xs: "auto", sm: "auto" },
            }}>
            Villas
          </Button>
          <Button
            variant='outlined'
            sx={{
              color: "text.primary",
              "&:hover": { color: "primary.main" },
              fontSize: { xs: "0.75rem", sm: "0.875rem" },
              padding: { xs: "4px 8px", sm: "6px 12px" },
              minWidth: { xs: "auto", sm: "auto" },
            }}>
            Commercial
          </Button>
        </Box>

        {/* Property Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(1, 1fr)",
              sm: "repeat(2, 1fr)",
              md: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: { xs: 3, sm: 4 },
            px: { xs: 1, sm: 2 },
          }}>
          {properties.map((property) => (
            <Card
              key={property.id}
              sx={{
                borderRadius: 2,
                boxShadow: 3,
                "&:hover": {
                  boxShadow: 6,
                },
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}>
              {/* Property Image */}
              <Box sx={{ position: "relative" }}>
                <Box
                  component='img'
                  src={getPropertyImageUrl(property)}
                  alt={property.title}
                  sx={{
                    width: "100%",
                    height: { xs: 200, sm: 220, md: 256 },
                    objectFit: "cover",
                    borderRadius: "8px 8px 0 0",
                  }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src =
                      "https://placehold.co/600x400/cccccc/969696?text=Property+Image";
                  }}
                />
                <Box sx={{ position: "absolute", top: 1, right: 1 }}>
                  <Button
                    variant='contained'
                    sx={{
                      backgroundColor: "error.main",
                      minWidth: 0,
                      p: { xs: 0.75, sm: 1 },
                      borderRadius: "50%",
                      "&:hover": {
                        backgroundColor: "error.dark",
                      },
                    }}>
                    <Favorite
                      sx={{
                        color: "white",
                        fontSize: { xs: "1rem", sm: "1.25rem" },
                      }}
                    />
                  </Button>
                </Box>
                {property.isFeatured && (
                  <Box sx={{ position: "absolute", top: 1, left: 1 }}>
                    <Chip
                      label='Featured'
                      sx={{
                        backgroundColor: "success.main",
                        color: "white",
                        fontSize: { xs: "0.65rem", sm: "0.75rem" },
                      }}
                    />
                  </Box>
                )}
              </Box>

              {/* Property Details */}
              <CardContent
                sx={{
                  p: { xs: 2, sm: 3 },
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    mb: { xs: 1.5, sm: 2 },
                  }}>
                  <Box>
                    <Typography
                      variant='h6'
                      sx={{
                        fontWeight: "bold",
                        color: "text.primary",
                        mb: 0.5,
                        fontSize: { xs: "1rem", sm: "1.125rem" },
                      }}>
                      {property.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: "text.secondary",
                        fontSize: { xs: "0.875rem", sm: "1rem" },
                      }}>
                      {property.location}
                    </Typography>
                  </Box>
                  <Typography
                    sx={{
                      fontSize: { xs: "1.125rem", sm: "1.25rem" },
                      fontWeight: "bold",
                      color: "primary.main",
                    }}>
                    {property.price}
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    color: "text.secondary",
                    mb: { xs: 2, sm: 3 },
                    flexWrap: "wrap",
                  }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mr: { xs: 2, sm: 3 },
                    }}>
                    <Bed
                      sx={{ mr: 0.5, fontSize: { xs: "1rem", sm: "1.25rem" } }}
                    />
                    <span style={{ fontSize: "0.875rem" }}>
                      {property.bedrooms} Beds
                    </span>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      mr: { xs: 2, sm: 3 },
                    }}>
                    <Bathtub
                      sx={{ mr: 0.5, fontSize: { xs: "1rem", sm: "1.25rem" } }}
                    />
                    <span style={{ fontSize: "0.875rem" }}>
                      {property.bathrooms} Baths
                    </span>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <SquareFoot
                      sx={{ mr: 0.5, fontSize: { xs: "1rem", sm: "1.25rem" } }}
                    />
                    <span style={{ fontSize: "0.875rem" }}>
                      {property.area}
                    </span>
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mt: "auto",
                  }}>
                  <Chip
                    label={property.type}
                    variant='outlined'
                    sx={{
                      borderColor: "primary.main",
                      color: "primary.main",
                      fontSize: { xs: "0.75rem", sm: "0.875rem" },
                    }}
                  />
                  <Button
                    variant='outlined'
                    sx={{
                      color: "primary.main",
                      borderColor: "primary.main",
                      fontSize: { xs: "0.75rem", sm: "0.875rem" },
                      padding: { xs: "4px 8px", sm: "6px 12px" },
                    }}>
                    View Details
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* View All Button */}
        <Box sx={{ textAlign: "center", mt: { xs: 6, sm: 7, md: 8 } }}>
          <Button
            variant='contained'
            size='large'
            sx={{
              backgroundColor: "primary.main",
              px: { xs: 3, sm: 4 },
              py: { xs: 1, sm: 1.5 },
              fontSize: { xs: "0.875rem", sm: "1rem" },
              "&:hover": {
                backgroundColor: "primary.dark",
              },
            }}>
            View All Properties
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default PropertyListings;
