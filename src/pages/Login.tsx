import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

const Login = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const isAuthenticated = useAuthStore( (state) => state.isAuthenticated
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);
      await login(email.trim(), password);

      navigate("/");
    } catch {
      setError("Unable to log in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (isAuthenticated){
    return (
      <main className="page">
        <h1>You are already logged in</h1>
        <button onClick={() => navigate("/")}>
          Return Home
        </button>
      </main>
    );
  }

  return (
    <main className="page">
      <h1>Login</h1>
      <p>Log in to manage your recipes.</p>

      <form className="recipe-form" onSubmit={handleSubmit}>
        <label htmlFor="email">Email address</label>

        <input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="password">Password</label>

        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || !email.trim() || !password.trim()}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="login-note">
        You can use any valid emial address and a password containing at least 6 characters.
      </p>
    </main>
  );
};

export default Login;