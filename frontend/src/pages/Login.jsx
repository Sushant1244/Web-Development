

import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import '../styles/login.css';
import Api, { loginUserApi } from '../services/api';

// validation constants
const EMAIL_PATTERN = /\S+@\S+\.\S+/;

const validateEmail = {
  required: 'Email is required',
  pattern: {
    value: EMAIL_PATTERN,
    message: 'Invalid email address',
  },
};

const validatePassword = {
  required: 'Password is required',
  minLength: {
    value: 6,
    message: 'Minimum 6 characters',
  },
};

// format payload
const formatLoginPayload = (data) => ({
  email: data.email,
  password: data.password,
});

// API call uses shared client
const callLoginApi = (payload) => loginUserApi(payload).then(res => res.data || res);

const Login = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
  // debug: show which baseURL the client will call
  console.debug('API baseURL:', Api.defaults.baseURL);
  const result = await callLoginApi(formatLoginPayload(data));

      // store token if provided
      if (result?.token) {
        localStorage.setItem('token', result.token);
        // set auth header for shared Api client
        Api.defaults.headers.common.authorization = `Bearer ${result.token}`;
      }

      // store user details and navigate to admin dashboard if admin
      if (result?.user) {
        localStorage.setItem('user', JSON.stringify(result.user));
        if (result.user.role === 'admin') {
          toast.success('Admin login successful');
          navigate('/admin');
          return;
        }
      }

      toast.success('Login successful');
      navigate('/');
    } catch (error) {
      const msg = error?.response?.data?.message || error.message || 'Something went wrong';
      console.error('Login error:', error?.response || error);
      toast.error(msg);
    }
  };

  const handleLoginSubmit = handleSubmit(onSubmit);

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLoginSubmit} noValidate>
        <h2>Login</h2>

        <div className="form-group">
          <input
            type="email"
            placeholder="Enter your email"
            {...register('email', validateEmail)}
            className={errors.email ? 'input-error' : ''}
          />
          {errors.email && <p className="error-text">{errors.email.message}</p>}
        </div>

        <div className="form-group">
          <input
            type="password"
            placeholder="Enter your password"
            {...register('password', validatePassword)}
            className={errors.password ? 'input-error' : ''}
          />
          {errors.password && (
            <p className="error-text">{errors.password.message}</p>
          )}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in...' : 'Login'}
        </button>

        <p className="redirect-text">
          Don’t have an account?{' '}
          <button type="button" onClick={() => navigate('/register')} style={{ background: 'none', border: 'none', color: '#2563eb', cursor: 'pointer', padding: 0 }}>
            Register
          </button>
        </p>

        <p style={{ marginTop: 6 }}>
          <button type="button" onClick={() => navigate('/forgot-password')} style={{ background: 'none', border: 'none', color: '#2563eb', cursor: 'pointer', padding: 0 }}>
            Forgot password?
          </button>
        </p>
      </form>
    </div>
  );
};

export default Login;