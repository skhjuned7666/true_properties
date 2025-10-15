import { Box, Typography, Button, IconButton, useTheme } from "@mui/material";
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  LocationOn,
  Phone,
  Email,
} from "@mui/icons-material";

const Footer = () => {
  const theme = useTheme();
  const currentYear = new Date().getFullYear();

  return (
    <Box
      id='footer'
      sx={{
        backgroundColor: "background.paper",
        color: "text.primary",
        pt: { xs: 6, sm: 7, md: 8 },
        pb: { xs: 3, sm: 4 },
        px: { xs: 2, sm: 3, md: 4 },
      }}>
      <Box sx={{ maxWidth: "xl", mx: "auto" }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(1, 1fr)",
              sm: "repeat(2, 1fr)",
              md: "repeat(4, 1fr)",
            },
            gap: { xs: 4, sm: 5, md: 6 },
            mb: { xs: 5, sm: 6, md: 8 },
          }}>
          {/* Company Info */}
          <Box sx={{ minWidth: 200 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                mb: { xs: 2, sm: 3 },
              }}>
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
                  target.src =
                    "https://placehold.co/40x40/1976d2/ffffff?text=RE";
                }}
              />
              <Typography
                variant='h6'
                sx={{
                  fontSize: { xs: "1.25rem", sm: "1.5rem" },
                  fontWeight: "bold",
                }}>
                Real
                <Box component='span' sx={{ color: "primary.main" }}>
                  Estate
                </Box>
              </Typography>
            </Box>
            <Typography
              sx={{
                color: "text.secondary",
                mb: { xs: 2, sm: 3 },
                fontSize: { xs: "0.875rem", sm: "1rem" },
              }}>
              Your trusted partner in finding the perfect property. We
              specialize in residential and commercial real estate services.
            </Typography>
            <Box sx={{ display: "flex", gap: { xs: 1, sm: 1.5 } }}>
              <IconButton
                sx={{
                  backgroundColor:
                    theme.palette.mode === "dark"
                      ? "rgba(255, 255, 255, 0.1)"
                      : "rgba(0, 0, 0, 0.04)",
                  color: "text.primary",
                  "&:hover": {
                    backgroundColor:
                      theme.palette.mode === "dark"
                        ? "rgba(255, 255, 255, 0.2)"
                        : "rgba(0, 0, 0, 0.08)",
                  },
                  width: { xs: 36, sm: 40 },
                  height: { xs: 36, sm: 40 },
                }}>
                <Facebook sx={{ fontSize: { xs: "1rem", sm: "1.25rem" } }} />
              </IconButton>
              <IconButton
                sx={{
                  backgroundColor:
                    theme.palette.mode === "dark"
                      ? "rgba(255, 255, 255, 0.1)"
                      : "rgba(0, 0, 0, 0.04)",
                  color: "text.primary",
                  "&:hover": {
                    backgroundColor:
                      theme.palette.mode === "dark"
                        ? "rgba(255, 255, 255, 0.2)"
                        : "rgba(0, 0, 0, 0.08)",
                  },
                  width: { xs: 36, sm: 40 },
                  height: { xs: 36, sm: 40 },
                }}>
                <Twitter sx={{ fontSize: { xs: "1rem", sm: "1.25rem" } }} />
              </IconButton>
              <IconButton
                sx={{
                  backgroundColor:
                    theme.palette.mode === "dark"
                      ? "rgba(255, 255, 255, 0.1)"
                      : "rgba(0, 0, 0, 0.04)",
                  color: "text.primary",
                  "&:hover": {
                    backgroundColor:
                      theme.palette.mode === "dark"
                        ? "rgba(255, 255, 255, 0.2)"
                        : "rgba(0, 0, 0, 0.08)",
                  },
                  width: { xs: 36, sm: 40 },
                  height: { xs: 36, sm: 40 },
                }}>
                <Instagram sx={{ fontSize: { xs: "1rem", sm: "1.25rem" } }} />
              </IconButton>
              <IconButton
                sx={{
                  backgroundColor:
                    theme.palette.mode === "dark"
                      ? "rgba(255, 255, 255, 0.1)"
                      : "rgba(0, 0, 0, 0.04)",
                  color: "text.primary",
                  "&:hover": {
                    backgroundColor:
                      theme.palette.mode === "dark"
                        ? "rgba(255, 255, 255, 0.2)"
                        : "rgba(0, 0, 0, 0.08)",
                  },
                  width: { xs: 36, sm: 40 },
                  height: { xs: 36, sm: 40 },
                }}>
                <LinkedIn sx={{ fontSize: { xs: "1rem", sm: "1.25rem" } }} />
              </IconButton>
            </Box>
          </Box>

          {/* Quick Links */}
          <Box sx={{ minWidth: 150 }}>
            <Typography
              variant='h6'
              sx={{
                fontSize: { xs: "1rem", sm: "1.125rem" },
                fontWeight: "semibold",
                mb: { xs: 1.5, sm: 2 },
              }}>
              Quick Links
            </Typography>
            <Box component='ul' sx={{ listStyle: "none", p: 0, m: 0 }}>
              <Box component='li' sx={{ mb: { xs: 1, sm: 1.5 } }}>
                <Button
                  sx={{
                    color: "text.secondary",
                    p: 0,
                    minWidth: 0,
                    justifyContent: "flex-start",
                    "&:hover": { color: "text.primary" },
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}>
                  Home
                </Button>
              </Box>
              <Box component='li' sx={{ mb: { xs: 1, sm: 1.5 } }}>
                <Button
                  sx={{
                    color: "text.secondary",
                    p: 0,
                    minWidth: 0,
                    justifyContent: "flex-start",
                    "&:hover": { color: "text.primary" },
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}>
                  Properties
                </Button>
              </Box>
              <Box component='li' sx={{ mb: { xs: 1, sm: 1.5 } }}>
                <Button
                  sx={{
                    color: "text.secondary",
                    p: 0,
                    minWidth: 0,
                    justifyContent: "flex-start",
                    "&:hover": { color: "text.primary" },
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}>
                  Services
                </Button>
              </Box>
              <Box component='li' sx={{ mb: { xs: 1, sm: 1.5 } }}>
                <Button
                  sx={{
                    color: "text.secondary",
                    p: 0,
                    minWidth: 0,
                    justifyContent: "flex-start",
                    "&:hover": { color: "text.primary" },
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}>
                  About Us
                </Button>
              </Box>
              <Box component='li' sx={{ mb: { xs: 1, sm: 1.5 } }}>
                <Button
                  sx={{
                    color: "text.secondary",
                    p: 0,
                    minWidth: 0,
                    justifyContent: "flex-start",
                    "&:hover": { color: "text.primary" },
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}>
                  Contact
                </Button>
              </Box>
            </Box>
          </Box>

          {/* Services */}
          <Box sx={{ minWidth: 150 }}>
            <Typography
              variant='h6'
              sx={{
                fontSize: { xs: "1rem", sm: "1.125rem" },
                fontWeight: "semibold",
                mb: { xs: 1.5, sm: 2 },
              }}>
              Our Services
            </Typography>
            <Box component='ul' sx={{ listStyle: "none", p: 0, m: 0 }}>
              <Box component='li' sx={{ mb: { xs: 1, sm: 1.5 } }}>
                <Button
                  sx={{
                    color: "text.secondary",
                    p: 0,
                    minWidth: 0,
                    justifyContent: "flex-start",
                    "&:hover": { color: "text.primary" },
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}>
                  Property Management
                </Button>
              </Box>
              <Box component='li' sx={{ mb: { xs: 1, sm: 1.5 } }}>
                <Button
                  sx={{
                    color: "text.secondary",
                    p: 0,
                    minWidth: 0,
                    justifyContent: "flex-start",
                    "&:hover": { color: "text.primary" },
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}>
                  Property Valuation
                </Button>
              </Box>
              <Box component='li' sx={{ mb: { xs: 1, sm: 1.5 } }}>
                <Button
                  sx={{
                    color: "text.secondary",
                    p: 0,
                    minWidth: 0,
                    justifyContent: "flex-start",
                    "&:hover": { color: "text.primary" },
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}>
                  Investment Consulting
                </Button>
              </Box>
              <Box component='li' sx={{ mb: { xs: 1, sm: 1.5 } }}>
                <Button
                  sx={{
                    color: "text.secondary",
                    p: 0,
                    minWidth: 0,
                    justifyContent: "flex-start",
                    "&:hover": { color: "text.primary" },
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}>
                  Legal Assistance
                </Button>
              </Box>
              <Box component='li' sx={{ mb: { xs: 1, sm: 1.5 } }}>
                <Button
                  sx={{
                    color: "text.secondary",
                    p: 0,
                    minWidth: 0,
                    justifyContent: "flex-start",
                    "&:hover": { color: "text.primary" },
                    fontSize: { xs: "0.875rem", sm: "1rem" },
                  }}>
                  Home Staging
                </Button>
              </Box>
            </Box>
          </Box>

          {/* Newsletter */}
          <Box sx={{ minWidth: 250 }}>
            <Typography
              variant='h6'
              sx={{
                fontSize: { xs: "1rem", sm: "1.125rem" },
                fontWeight: "semibold",
                mb: { xs: 1.5, sm: 2 },
              }}>
              Newsletter
            </Typography>
            <Typography
              sx={{
                color: "text.secondary",
                mb: { xs: 2, sm: 3 },
                fontSize: { xs: "0.875rem", sm: "1rem" },
              }}>
              Subscribe to our newsletter for the latest properties and market
              updates.
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: { xs: 1, sm: 0 },
              }}>
              <Box
                component='input'
                type='email'
                placeholder='Your email address'
                sx={{
                  flex: 1,
                  py: { xs: 1, sm: 1.5 },
                  px: 2,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 1,
                  fontSize: "0.875rem",
                  backgroundColor: "background.paper",
                  color: "text.primary",
                  "&:focus": {
                    outline: "none",
                    borderColor: "primary.main",
                  },
                }}
              />
              <Button
                variant='contained'
                sx={{
                  backgroundColor: "primary.main",
                  color: "white",
                  "&:hover": {
                    backgroundColor: "primary.dark",
                  },
                  py: { xs: 1, sm: 1.5 },
                  px: { xs: 2, sm: 3 },
                  borderRadius: 1,
                  ml: { xs: 0, sm: 1 },
                  mt: { xs: 1, sm: 0 },
                  fontSize: "0.875rem",
                  whiteSpace: "nowrap",
                }}>
                Subscribe
              </Button>
            </Box>
          </Box>

          {/* Contact Info */}
          <Box sx={{ minWidth: 200 }}>
            <Typography
              variant='h6'
              sx={{
                fontSize: { xs: "1rem", sm: "1.125rem" },
                fontWeight: "semibold",
                mb: { xs: 1.5, sm: 2 },
              }}>
              Contact Us
            </Typography>
            <Box sx={{ display: "flex", alignItems: "flex-start", mb: 2 }}>
              <LocationOn
                sx={{ color: "primary.main", mr: 1.5, mt: 0.5, flexShrink: 0 }}
              />
              <Typography
                sx={{ color: "text.secondary", fontSize: "0.875rem" }}>
                123 Real Estate Blvd, Suite 100
                <br />
                New York, NY 10001
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
              <Phone sx={{ color: "primary.main", mr: 1.5, flexShrink: 0 }} />
              <Typography
                sx={{ color: "text.secondary", fontSize: "0.875rem" }}>
                (555) 123-4567
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Email sx={{ color: "primary.main", mr: 1.5, flexShrink: 0 }} />
              <Typography
                sx={{ color: "text.secondary", fontSize: "0.875rem" }}>
                info@realestate.com
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Copyright */}
        <Box
          sx={{
            borderTop: "1px solid",
            borderColor: "divider",
            pt: { xs: 3, sm: 4 },
            mt: { xs: 5, sm: 6, md: 8 },
          }}>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              fontSize: { xs: "0.75rem", sm: "0.875rem" },
            }}>
            © {currentYear} RealEstate. All rights reserved.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
