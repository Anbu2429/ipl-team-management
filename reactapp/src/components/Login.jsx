import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  TextField,
  Button,
  Paper,
  Typography,
  Box,
  Snackbar,
  Alert,
  Link,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api"; // make sure this path is correct

const LOGIN_TIMEOUT = 2 * 60 * 60 * 1000; // 2 hours

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState("");
  const [successMessage, setSuccessMessage] = React.useState("");

  // Check for existing login
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedRole = localStorage.getItem("role");
    const loginTime = localStorage.getItem("loginTime");

    if (storedToken && storedRole && loginTime) {
      const now = new Date().getTime();
      if (now - parseInt(loginTime, 10) < LOGIN_TIMEOUT) {
        navigate(storedRole === "Admin" ? "/admin/dashboard" : "/home");
      } else {
        localStorage.clear();
      }
    }
  }, [navigate]);

  // Handle form submission
  const onSubmit = async (data) => {
    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await loginUser({
        email: data.email,
        password: data.password,
        role: data.role
      });

      if (response.success && response.role === data.role) {
        setSuccessMessage(response.message || "Login Successful!");
        const role = data.role;
        if (onLogin) onLogin(response.token, role);

        localStorage.setItem("token", response.token);
        localStorage.setItem("role", role);
        localStorage.setItem("loginTime", new Date().getTime().toString());

        navigate(role === "Admin" ? "/admin/dashboard" : "/home");
      } else {
        setErrorMessage(response.message || "Invalid email, password, or role");
      }
    } catch (err) {
      setErrorMessage(err.message || "Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      sx={{
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        padding: 2,
      }}
    >
      <Paper
        elevation={12}
        sx={{
          p: 5,
          width: 400,
          borderRadius: 4,
          boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(10px)",
        }}
      >
        <Typography
          variant="h4"
          align="center"
          mb={3}
          sx={{
            fontWeight: "bold",
            background: "-webkit-linear-gradient(#667eea, #764ba2)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}
        >
          Welcome Back
        </Typography>

        <Typography variant="body1" align="center" mb={3} color="text.secondary">
          Login to your account
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            margin="normal"
            {...register("email", { required: "Email is required" })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            {...register("password", { required: "Password is required" })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <FormControl fullWidth margin="normal">
            <InputLabel>Role</InputLabel>
            <Select
              defaultValue="Player"
              {...register("role", { required: "Role is required" })}
            >
              <MenuItem value="Player">Player</MenuItem>
              <MenuItem value="Admin">Admin</MenuItem>
            </Select>
          </FormControl>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              py: 1.5,
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              color: "#fff",
              fontWeight: "bold",
              borderRadius: 2,
              "&:hover": {
                background: "linear-gradient(135deg, #764ba2, #667eea)",
              },
            }}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>
        </form>

        <Box mt={2} textAlign="center">
          <Typography variant="body2" color="text.secondary">
            Don’t have an account?{" "}
            <Link
              component="button"
              onClick={() => navigate("/signup")}
              sx={{ color: "#764ba2", fontWeight: "bold" }}
            >
              Sign Up
            </Link>
          </Typography>
        </Box>

        <Snackbar open={!!errorMessage} autoHideDuration={4000} onClose={() => setErrorMessage("")}>
          <Alert severity="error" onClose={() => setErrorMessage("")}>{errorMessage}</Alert>
        </Snackbar>

        <Snackbar open={!!successMessage} autoHideDuration={4000} onClose={() => setSuccessMessage("")}>
          <Alert severity="success" onClose={() => setSuccessMessage("")}>{successMessage}</Alert>
        </Snackbar>
      </Paper>
    </Box>
  );
};

export default Login;
