import { Typography, Card, CardContent, Avatar, Box } from "@mui/material";
import { Star } from "@mui/icons-material";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Home Buyer",
    content:
      "The team helped us find our dream home in just two weeks. Their expertise and dedication are unmatched!",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Property Investor",
    content:
      "As an investor, I appreciate their market knowledge and ability to find profitable opportunities quickly.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "First-time Homeowner",
    content:
      "Being a first-time buyer was intimidating, but their guidance made the process smooth and stress-free.",
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <Box
      id='testimonials'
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
            Client Testimonials
          </Typography>
          <Typography
            sx={{
              color: "text.secondary",
              maxWidth: "md",
              mx: "auto",
              fontSize: { xs: "0.875rem", sm: "1rem" },
            }}>
            Hear what our satisfied clients have to say about their experience
            with us.
          </Typography>
        </Box>

        {/* Testimonials Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(1, 1fr)",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: { xs: 3, sm: 4 },
            px: { xs: 1, sm: 2 },
          }}>
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              sx={{
                borderRadius: 2,
                boxShadow: 1,
                border: "1px solid",
                borderColor: "divider",
                "&:hover": {
                  boxShadow: 3,
                },
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}>
              <CardContent
                sx={{
                  p: { xs: 3, sm: 4 },
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                }}>
                {/* Rating */}
                <Box sx={{ display: "flex", mb: { xs: 2, sm: 3 } }}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      sx={{
                        color:
                          i < testimonial.rating
                            ? "warning.main"
                            : "text.disabled",
                        fill: i < testimonial.rating ? "currentColor" : "none",
                        fontSize: { xs: "1.25rem", sm: "1.5rem" },
                      }}
                    />
                  ))}
                </Box>

                {/* Testimonial Content */}
                <Typography
                  sx={{
                    color: "text.primary",
                    fontStyle: "italic",
                    mb: { xs: 3, sm: 4 },
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                    flexGrow: 1,
                  }}>
                  "{testimonial.content}"
                </Typography>

                {/* Client Info */}
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Avatar
                    src={`https://picsum.photos/seed/client${testimonial.id}/100/100`}
                    alt={testimonial.name}
                    sx={{
                      mr: { xs: 1.5, sm: 2 },
                      width: { xs: 48, sm: 56 },
                      height: { xs: 48, sm: 56 },
                    }}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src =
                        "https://placehold.co/100x100/cccccc/969696?text=Client";
                    }}
                  />
                  <Box>
                    <Typography
                      sx={{
                        fontWeight: "semibold",
                        color: "text.primary",
                        fontSize: { xs: "1rem", sm: "1.125rem" },
                      }}>
                      {testimonial.name}
                    </Typography>
                    <Typography
                      sx={{
                        color: "text.secondary",
                        fontSize: { xs: "0.75rem", sm: "0.875rem" },
                        mt: 0.5,
                      }}>
                      {testimonial.role}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default Testimonials;
