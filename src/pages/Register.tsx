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
} from "@mui/icons-material";

const Register = ({
  onRegister,
  onNavigateToSignIn,
}: {
  onRegister: (userData?: any) => void;
  onNavigateToSignIn: () => void;
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [error, setError] = useState("");

  const handleClickShowPassword = () => setShowPassword(!showPassword);
  const handleClickShowConfirmPassword = () =>
    setShowConfirmPassword(!showConfirmPassword);
  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  const handleGoogleSignIn = () => {
    console.log("Initiating Google Sign-Up");
    // Simulate OAuth process
    alert(
      "Redirecting to Google for authentication...\nIn a real application, this would open a popup or redirect to Google OAuth."
    );

    // Simulate successful registration after a delay
    setTimeout(() => {
      console.log("Google Sign-Up successful");
      // Simulate user data from Google OAuth
      const userData = {
        firstName: "John",
        lastName: "GoogleUser",
        email: "john.google@example.com",
        phone: "+1 (555) 987-6543",
        address: "456 OAuth St, Googleville, CA 90210",
      };
      onRegister(userData);
    }, 1000);
  };

  const handleFacebookSignIn = () => {
    console.log("Initiating Facebook Sign-Up");
    // Simulate OAuth process
    alert(
      "Redirecting to Facebook for authentication...\nIn a real application, this would open a popup or redirect to Facebook OAuth."
    );

    // Simulate successful registration after a delay
    setTimeout(() => {
      console.log("Facebook Sign-Up successful");
      // Simulate user data from Facebook OAuth
      const userData = {
        firstName: "Jane",
        lastName: "FacebookUser",
        email: "jane.facebook@example.com",
        phone: "+1 (555) 456-7890",
        address: "789 Social Ave, Facebook City, CA 90210",
      };
      onRegister(userData);
    }, 1000);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    // Validation
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (!agreeToTerms) {
      setError("Please agree to the Terms of Service and Privacy Policy");
      return;
    }

    // In a real app, this would call your registration API
    console.log("Registration attempt with:", {
      firstName,
      lastName,
      email,
      password,
    });

    // For demo purposes, we'll simulate a successful registration with user data
    const userData = {
      firstName: firstName,
      lastName: lastName,
      email: email,
      phone: "+1 (555) 123-4567",
      address: "123 Main St, New York, NY 10001",
    };
    onRegister(userData);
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
            Create Account
          </Typography>
          <Typography sx={{ color: "text.secondary" }}>
            Sign up to get started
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
            Sign up with Google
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
            Sign up with Facebook
          </Button>
        </Box>

        <Divider sx={{ my: 3 }}>or</Divider>

        <Box component='form' onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              margin='normal'
              required
              fullWidth
              id='firstName'
              label='First Name'
              name='firstName'
              autoComplete='given-name'
              autoFocus
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <TextField
              margin='normal'
              required
              fullWidth
              id='lastName'
              label='Last Name'
              name='lastName'
              autoComplete='family-name'
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </Box>
          <TextField
            margin='normal'
            required
            fullWidth
            id='email'
            label='Email Address'
            name='email'
            autoComplete='email'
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
            autoComplete='new-password'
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
          <TextField
            margin='normal'
            required
            fullWidth
            name='confirmPassword'
            label='Confirm Password'
            type={showConfirmPassword ? "text" : "password"}
            id='confirmPassword'
            autoComplete='new-password'
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            InputProps={{
              endAdornment: (
                <IconButton
                  aria-label='toggle password visibility'
                  onClick={handleClickShowConfirmPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge='end'>
                  {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              ),
            }}
          />
          <FormControlLabel
            control={
              <Checkbox
                value='allowExtraEmails'
                color='primary'
                checked={agreeToTerms}
                onChange={(e) => setAgreeToTerms(e.target.checked)}
              />
            }
            label={
              <Typography variant='body2' sx={{ fontSize: "0.875rem" }}>
                I agree to the{" "}
                <Link href='#' variant='body2'>
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href='#' variant='body2'>
                  Privacy Policy
                </Link>
              </Typography>
            }
            sx={{ mt: 2 }}
          />
          <Button
            type='submit'
            fullWidth
            variant='contained'
            sx={{
              mt: 3,
              py: 1.5,
              backgroundColor: "primary.main",
              "&:hover": {
                backgroundColor: "primary.dark",
              },
            }}>
            Sign Up
          </Button>
          <Box sx={{ textAlign: "center", mt: 3 }}>
            <Typography sx={{ color: "text.secondary" }}>
              Already have an account?{" "}
              <Link
                component='button'
                variant='body2'
                onClick={onNavigateToSignIn}
                sx={{ cursor: "pointer" }}>
                Sign in
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Register;
