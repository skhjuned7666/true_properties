import { Typography, Card, CardContent, Box } from "@mui/material";
import { Home, Search, SupportAgent, Verified } from "@mui/icons-material";

const features = [
  {
    id: 1,
    title: "Wide Range of Properties",
    description:
      "Browse through our extensive collection of residential and commercial properties to find your perfect match.",
    icon: <Home sx={{ color: "primary.main", fontSize: { xs: 32, sm: 40 } }} />,
  },
  {
    id: 2,
    title: "Smart Search",
    description:
      "Our advanced search filters help you find properties that match your exact requirements quickly.",
    icon: (
      <Search sx={{ color: "primary.main", fontSize: { xs: 32, sm: 40 } }} />
    ),
  },
  {
    id: 3,
    title: "Expert Agents",
    description:
      "Work with our experienced real estate professionals who provide personalized guidance throughout your journey.",
    icon: (
      <SupportAgent
        sx={{ color: "primary.main", fontSize: { xs: 32, sm: 40 } }}
      />
    ),
  },
  {
    id: 4,
    title: "Verified Listings",
    description:
      "All our property listings are thoroughly verified to ensure accuracy and authenticity.",
    icon: (
      <Verified sx={{ color: "primary.main", fontSize: { xs: 32, sm: 40 } }} />
    ),
  },
];

const Features = () => {
  return (
    <Box
      sx={{
        py: { xs: 6, sm: 7, md: 8 },
        px: { xs: 2, sm: 3, md: 4 },
        backgroundColor: "background.default",
      }}>
      <Box sx={{ maxWidth: "xl", mx: "auto" }}>
        {/* Section Header */}
        <Box sx={{ textAlign: "center", mb: { xs: 4, sm: 5, md: 8 } }}>
          <Typography
            variant='h2'
            sx={{
              fontSize: { xs: "1.75rem", sm: "2.25rem", md: "2.5rem" },
              fontWeight: "bold",
              color: "text.primary",
              mb: { xs: 1.5, sm: 2 },
            }}>
            Why Choose Us
          </Typography>
          <Typography
            sx={{
              color: "text.secondary",
              maxWidth: "md",
              mx: "auto",
              fontSize: { xs: "0.875rem", sm: "1rem" },
            }}>
            We provide exceptional real estate services that make your property
            journey smooth and successful.
          </Typography>
        </Box>

        {/* Features Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(1, 1fr)",
              sm: "repeat(2, 1fr)",
              md: "repeat(4, 1fr)",
            },
            gap: { xs: 3, sm: 4 },
            px: { xs: 1, sm: 2 },
          }}>
          {features.map((feature) => (
            <Card
              key={feature.id}
              sx={{
                borderRadius: 2,
                boxShadow: 2,
                border: "1px solid",
                borderColor: "divider",
                "&:hover": {
                  boxShadow: 4,
                },
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}>
              <CardContent
                sx={{
                  p: { xs: 3, sm: 4 },
                  textAlign: "center",
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}>
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: { xs: 64, sm: 80 },
                    height: { xs: 64, sm: 80 },
                    borderRadius: "50%",
                    backgroundColor: "primary.light",
                    mb: { xs: 2, sm: 3 },
                  }}>
                  {feature.icon}
                </Box>
                <Typography
                  variant='h6'
                  sx={{
                    fontWeight: "bold",
                    color: "text.primary",
                    mb: { xs: 1.5, sm: 2 },
                    fontSize: { xs: "1rem", sm: "1.125rem" },
                  }}>
                  {feature.title}
                </Typography>
                <Typography
                  sx={{
                    color: "text.secondary",
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                    textAlign: "center",
                  }}>
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Features;
