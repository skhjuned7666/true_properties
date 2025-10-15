import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  Divider,
  IconButton,
  Alert,
} from "@mui/material";
import {
  Google,
  Facebook,
  Visibility,
  VisibilityOff,
  Settings as SettingsIcon,
} from "@mui/icons-material";

const SignIn = ({
  onSignIn,
  onNavigateToForgotPassword,
  onNavigateToRegister,
}: {
  onSignIn: (userData?: any) => void;
  onNavigateToForgotPassword: () => void;
  onNavigateToRegister: () => void;
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleClickShowPassword = () => setShowPassword(!showPassword);
  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  const handleGoogleSignIn = () => {
    console.log("Initiating Google Sign-In");
    // Simulate OAuth process
    alert(
      "Redirecting to Google for authentication...\nIn a real application, this would open a popup or redirect to Google OAuth."
    );

    // Simulate successful authentication after a delay
    setTimeout(() => {
      console.log("Google Sign-In successful");
      // Simulate user data from Google OAuth
      const userData = {
        firstName: "John",
        lastName: "GoogleUser",
        email: "john.google@example.com",
        phone: "+1 (555) 987-6543",
        address: "456 OAuth St, Googleville, CA 90210",
      };
      onSignIn(userData);
    }, 1000);
  };

  const handleFacebookSignIn = () => {
    console.log("Initiating Facebook Sign-In");
    // Simulate OAuth process
    alert(
      "Redirecting to Facebook for authentication...\nIn a real application, this would open a popup or redirect to Facebook OAuth."
    );

    // Simulate successful authentication after a delay
    setTimeout(() => {
      console.log("Facebook Sign-In successful");
      // Simulate user data from Facebook OAuth
      const userData = {
        firstName: "Jane",
        lastName: "FacebookUser",
        email: "jane.facebook@example.com",
        phone: "+1 (555) 456-7890",
        address: "789 Social Ave, Facebook City, CA 90210",
      };
      onSignIn(userData);
    }, 1000);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    // Simple validation
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    // In a real app, this would call your authentication API
    console.log("Sign in attempt with:", { email, password, rememberMe });

    // For demo purposes, we'll simulate a successful sign-in with user data
    const userData = {
      firstName: "John",
      lastName: "Doe",
      email: email,
      phone: "+1 (555) 123-4567",
      address: "123 Main St, New York, NY 10001",
    };
    onSignIn(userData);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "grey.50",
        py: 4,
        position: "relative",
      }}>
      <Box
        sx={{
          backgroundColor: "white",
          borderRadius: 2,
          boxShadow: 3,
          p: { xs: 3, sm: 4, md: 5 },
          width: "100%",
          maxWidth: 450,
        }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography
            variant='h4'
            sx={{
              fontWeight: "bold",
              color: "primary.main",
              mb: 1,
            }}>
            Welcome Back
          </Typography>
          <Typography sx={{ color: "text.secondary" }}>
            Sign in to your account
          </Typography>
        </Box>

        {error && (
          <Alert severity='error' sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
          <Button
            fullWidth
            variant='outlined'
            startIcon={<Google />}
            sx={{
              py: 1.5,
              borderColor: "#4285f4",
              color: "#4285f4",
              "&:hover": {
                backgroundColor: "rgba(66, 133, 244, 0.08)",
                borderColor: "#4285f4",
              },
            }}
            onClick={handleGoogleSignIn}>
            Sign in with Google
          </Button>
          <Button
            fullWidth
            variant='outlined'
            startIcon={<Facebook />}
            sx={{
              py: 1.5,
              borderColor: "#4267b2",
              color: "#4267b2",
              "&:hover": {
                backgroundColor: "rgba(66, 103, 178, 0.08)",
                borderColor: "#4267b2",
              },
            }}
            onClick={handleFacebookSignIn}>
            Sign in with Facebook
          </Button>
        </Box>

        <Divider sx={{ my: 3 }}>or</Divider>

        <Box component='form' onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <TextField
            margin='normal'
            required
            fullWidth
            id='email'
            label='Email Address'
            name='email'
            autoComplete='email'
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <TextField
            margin='normal'
            required
            fullWidth
            name='password'
            label='Password'
            type={showPassword ? "text" : "password"}
            id='password'
            autoComplete='current-password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              endAdornment: (
                <IconButton
                  aria-label='toggle password visibility'
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge='end'>
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              ),
            }}
          />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mt: 2,
            }}>
            <FormControlLabel
              control={
                <Checkbox
                  value='remember'
                  color='primary'
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
              }
              label='Remember me'
            />
            <Link
              component='button'
              variant='body2'
              onClick={onNavigateToForgotPassword}
              sx={{ color: "primary.main" }}>
              Forgot password?
            </Link>
          </Box>
          <Button
            type='submit'
            fullWidth
            variant='contained'
            sx={{
              mt: 3,
              mb: 2,
              py: 1.5,
              backgroundColor: "primary.main",
              "&:hover": {
                backgroundColor: "primary.dark",
              },
            }}>
            Sign In
          </Button>
          <Box sx={{ textAlign: "center" }}>
            <Typography variant='body2' sx={{ color: "text.secondary" }}>
              Don't have an account?{" "}
              <Link
                component='button'
                variant='body2'
                onClick={onNavigateToRegister}
                sx={{ color: "primary.main" }}>
                Sign up
              </Link>
            </Typography>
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

export default SignIn;
