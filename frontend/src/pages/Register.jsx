import React from 'react';
import { useForm } from 'react-hook-form';
import { createUserApi } from '../services/api';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import '../styles/register.css';

// validation & formatting constants
const EMAIL_PATTERN = /\S+@\S+\.\S+/;

const formatRegisterPayload = (data) => ({
  username: data.fullName,
  email: data.email,
  password: data.password,
});

const validateFullName = {
  required: 'Full name is required',
};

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

const validateConfirmPassword = (password) => ({
  required: 'Confirm password is required',
  validate: (value) => value === password || 'Passwords do not match',
});

const validateTerms = {
  required: 'You must accept the terms',
};



const Register = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const password = watch('password');

  const onSubmit = async (data) => {
    try {
  await createUserApi(formatRegisterPayload(data));
  
      toast.success('Registration successful');
      navigate('/login');
    } catch (error) {
  const msg = error?.response?.data?.message || error.message || 'Something went wrong';
  toast.error(msg);
    }
  };

  const handleRegisterSubmit = handleSubmit(onSubmit);

  return (
    <div className="register-container">
      <div className="register-card">
        {/* Tabs */}
        <div className="tabs-container">
          <a href="/login" className="tab">Sign In</a>
          <a href="/register" className="tab active">Register</a>
        </div>

        <div className="register-content">
          <h1 className="register-title">Register</h1>

          <form onSubmit={handleRegisterSubmit} noValidate>
            {/* Full Name */}
            <div className="form-group">
              <label>FULL NAME</label>
              <input
                type="text"
                placeholder="Enter Your Full Name"
                {...register('fullName', validateFullName)}
                className={errors.fullName ? 'input-error' : ''}
              />
              {errors.fullName && (
                <span className="error-text">{errors.fullName.message}</span>
              )}
            </div>

            {/* Email */}
            <div className="form-group">
              <label>EMAIL</label>
              <input
                type="email"
                placeholder="Enter Your Email"
                {...register('email', validateEmail)}
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && (
                <span className="error-text">{errors.email.message}</span>
              )}
            </div>

            {/* Password */}
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="• • • • • • • •"
                {...register('password', validatePassword)}
                className={errors.password ? 'input-error' : ''}
              />
              {errors.password && (
                <span className="error-text">{errors.password.message}</span>
              )}
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="• • • • • • • •"
                {...register('confirmPassword', validateConfirmPassword(password))}
                className={errors.confirmPassword ? 'input-error' : ''}
              />
              {errors.confirmPassword && (
                <span className="error-text">
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>

            {/* Terms */}
            <div className="checkbox-group">
              <input
                type="checkbox"
                {...register('terms', validateTerms)}
              />
              <label>
                I agree to the <strong>Terms of Service</strong>
              </label>
            </div>
            {errors.terms && (
              <span className="error-text">{errors.terms.message}</span>
            )}

            {/* Submit */}
            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Signing up...' : 'Sign Up'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;