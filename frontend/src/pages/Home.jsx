import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 24 }}>
      <h1>Welcome to the Home Page</h1>
      <p>This is the main landing page of the application.</p>

      <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
        <button
          onClick={() => navigate('/login')}
          className="btn btn-primary"
          aria-label="Go to Login"
        >
          Login
        </button>

        <button
          onClick={() => navigate('/register')}
          className="btn btn-secondary"
          aria-label="Go to Register"
        >
          Register
        </button>
      </div>
    </div>
  );
};

export default Home;