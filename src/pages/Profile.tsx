import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Avatar,
  Divider,
  Card,
  CardContent,
  IconButton,
} from "@mui/material";
import {
  AccountCircle,
  Email,
  Phone,
  LocationOn,
  HomeWork,
  Settings as SettingsIcon,
} from "@mui/icons-material";

const Profile = ({
  userData: initialUserData,
  onSignOut,
  onNavigateToHome,
}: {
  userData?: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
  };
  onSignOut: () => void;
  onNavigateToHome?: () => void;
}) => {
  const [userData, setUserData] = useState(
    initialUserData || {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "+1 (555) 123-4567",
      address: "123 Main St, New York, NY 10001",
    }
  );

  const [properties] = useState([
    {
      id: 1,
      name: "Luxury Apartment",
      location: "New York, NY",
      price: "$1,200,000",
      image: "https://placehold.co/300x200/4caf50/ffffff?text=Luxury+Apartment",
    },
    {
      id: 2,
      name: "Beach House",
      location: "Miami, FL",
      price: "$2,500,000",
      image: "https://placehold.co/300x200/2196f3/ffffff?text=Beach+House",
    },
    {
      id: 3,
      name: "Mountain Retreat",
      location: "Aspen, CO",
      price: "$850,000",
      image: "https://placehold.co/300x200/ff9800/ffffff?text=Mountain+Retreat",
    },
  ]);

  const [favorites] = useState([
    {
      id: 4,
      name: "City Penthouse",
      location: "Chicago, IL",
      price: "$1,800,000",
      image: "https://placehold.co/300x200/9c27b0/ffffff?text=City+Penthouse",
    },
    {
      id: 5,
      name: "Suburban Villa",
      location: "Los Angeles, CA",
      price: "$3,200,000",
      image: "https://placehold.co/300x200/e91e63/ffffff?text=Suburban+Villa",
    },
  ]);

  const handleSaveChanges = () => {
    console.log("Saving user data:", userData);
    alert("Profile updated successfully!");
  };

  const handleSignOut = () => {
    console.log("Signing out user");
    onSignOut();
  };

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
            My Profile
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            {onNavigateToHome && (
              <Button
                variant='outlined'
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
            <Button variant='outlined' color='error' onClick={handleSignOut}>
              Sign Out
            </Button>
          </Box>
        </Box>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {/* Profile Info Section */}
          <Box sx={{ flex: "1 1 300px", minWidth: 300 }}>
            <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
              <CardContent sx={{ textAlign: "center" }}>
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    mx: "auto",
                    mb: 2,
                    backgroundColor: "primary.main",
                  }}>
                  <AccountCircle sx={{ fontSize: 60 }} />
                </Avatar>
                <Typography variant='h6' sx={{ fontWeight: "bold" }}>
                  {userData.firstName} {userData.lastName}
                </Typography>
                <Typography
                  variant='body2'
                  color='text.secondary'
                  sx={{ mb: 3 }}>
                  Real Estate Enthusiast
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ textAlign: "left" }}>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <Email sx={{ mr: 2, color: "primary.main" }} />
                    <Typography variant='body2'>{userData.email}</Typography>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    <Phone sx={{ mr: 2, color: "primary.main" }} />
                    <Typography variant='body2'>{userData.phone}</Typography>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <LocationOn sx={{ mr: 2, color: "primary.main" }} />
                    <Typography variant='body2'>{userData.address}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>

          {/* Profile Edit Section */}
          <Box sx={{ flex: "2 1 600px", minWidth: 300 }}>
            <Card sx={{ borderRadius: 2, boxShadow: 3, mb: 4 }}>
              <CardContent>
                <Typography variant='h6' sx={{ fontWeight: "bold", mb: 3 }}>
                  Personal Information
                </Typography>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 2 }}>
                  <Box sx={{ flex: "1 1 250px" }}>
                    <TextField
                      fullWidth
                      label='First Name'
                      value={userData.firstName}
                      onChange={(e) =>
                        setUserData({ ...userData, firstName: e.target.value })
                      }
                    />
                  </Box>
                  <Box sx={{ flex: "1 1 250px" }}>
                    <TextField
                      fullWidth
                      label='Last Name'
                      value={userData.lastName}
                      onChange={(e) =>
                        setUserData({ ...userData, lastName: e.target.value })
                      }
                    />
                  </Box>
                </Box>
                <Box sx={{ mb: 2 }}>
                  <TextField
                    fullWidth
                    label='Email Address'
                    value={userData.email}
                    onChange={(e) =>
                      setUserData({ ...userData, email: e.target.value })
                    }
                  />
                </Box>
                <Box sx={{ mb: 2 }}>
                  <TextField
                    fullWidth
                    label='Phone Number'
                    value={userData.phone}
                    onChange={(e) =>
                      setUserData({ ...userData, phone: e.target.value })
                    }
                  />
                </Box>
                <Box sx={{ mb: 2 }}>
                  <TextField
                    fullWidth
                    label='Address'
                    value={userData.address}
                    onChange={(e) =>
                      setUserData({ ...userData, address: e.target.value })
                    }
                  />
                </Box>
                <Button
                  variant='contained'
                  onClick={handleSaveChanges}
                  sx={{
                    backgroundColor: "primary.main",
                    "&:hover": {
                      backgroundColor: "primary.dark",
                    },
                  }}>
                  Save Changes
                </Button>
              </CardContent>
            </Card>

            {/* My Properties Section */}
            <Card sx={{ borderRadius: 2, boxShadow: 3, mb: 4 }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                  <HomeWork sx={{ mr: 1, color: "primary.main" }} />
                  <Typography variant='h6' sx={{ fontWeight: "bold" }}>
                    My Properties
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                  {properties.map((property) => (
                    <Box
                      key={property.id}
                      sx={{ flex: "1 1 250px", minWidth: 250 }}>
                      <Card sx={{ borderRadius: 2 }}>
                        <Box
                          component='img'
                          src={property.image}
                          alt={property.name}
                          sx={{
                            width: "100%",
                            height: 150,
                            objectFit: "cover",
                          }}
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src =
                              "https://placehold.co/300x200/4caf50/ffffff?text=Property";
                          }}
                        />
                        <CardContent>
                          <Typography
                            variant='subtitle1'
                            sx={{ fontWeight: "bold" }}>
                            {property.name}
                          </Typography>
                          <Typography
                            variant='body2'
                            color='text.secondary'
                            sx={{ mb: 1 }}>
                            {property.location}
                          </Typography>
                          <Typography
                            variant='body1'
                            sx={{ fontWeight: "bold", color: "primary.main" }}>
                            {property.price}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>

            {/* Favorites Section */}
            <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                  <HomeWork sx={{ mr: 1, color: "primary.main" }} />
                  <Typography variant='h6' sx={{ fontWeight: "bold" }}>
                    Favorite Properties
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                  {favorites.map((property) => (
                    <Box
                      key={property.id}
                      sx={{ flex: "1 1 250px", minWidth: 250 }}>
                      <Card sx={{ borderRadius: 2 }}>
                        <Box
                          component='img'
                          src={property.image}
                          alt={property.name}
                          sx={{
                            width: "100%",
                            height: 150,
                            objectFit: "cover",
                          }}
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src =
                              "https://placehold.co/300x200/4caf50/ffffff?text=Property";
                          }}
                        />
                        <CardContent>
                          <Typography
                            variant='subtitle1'
                            sx={{ fontWeight: "bold" }}>
                            {property.name}
                          </Typography>
                          <Typography
                            variant='body2'
                            color='text.secondary'
                            sx={{ mb: 1 }}>
                            {property.location}
                          </Typography>
                          <Typography
                            variant='body1'
                            sx={{ fontWeight: "bold", color: "primary.main" }}>
                            {property.price}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Box>
                  ))}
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

export default Profile;
