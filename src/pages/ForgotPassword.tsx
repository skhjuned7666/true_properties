import { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Link,
  Alert,
  IconButton,
} from "@mui/material";
import { ArrowBack } from "@mui/icons-material";

const ForgotPassword = ({
  onNavigateToSignIn,
}: {
  onNavigateToSignIn: () => void;
}) => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    // Simple validation
    if (!email) {
      setError("Please enter your email address");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    // In a real app, this would call your password reset API
    console.log("Password reset request for:", email);

    // Show loading state
    setSubmitted(true);

    // Simulate API call delay
    setTimeout(() => {
      console.log("Password reset email sent to:", email);
    }, 1000);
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
            Reset Password
          </Typography>
          <Typography sx={{ color: "text.secondary" }}>
            Enter your email address and we'll send you a link to reset your
            password
          </Typography>
        </Box>

        {submitted ? (
          <Box sx={{ textAlign: "center" }}>
            <Alert severity='success' sx={{ mb: 3 }}>
              If an account exists for {email}, you will receive a password
              reset link shortly. Please check your inbox and spam folder.
            </Alert>
            <Button
              fullWidth
              variant='outlined'
              startIcon={<ArrowBack />}
              onClick={onNavigateToSignIn}
              sx={{ py: 1.5 }}>
              Back to Sign In
            </Button>
          </Box>
        ) : (
          <>
            {error && (
              <Alert severity='error' sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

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
                Send Reset Link
              </Button>
              <Box sx={{ textAlign: "center", mt: 3 }}>
                <Link
                  component='button'
                  variant='body2'
                  onClick={onNavigateToSignIn}
                  sx={{ cursor: "pointer" }}>
                  <ArrowBack
                    sx={{ fontSize: "1rem", mr: 0.5, verticalAlign: "middle" }}
                  />
                  Back to Sign In
                </Link>
              </Box>
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
};

export default ForgotPassword;
