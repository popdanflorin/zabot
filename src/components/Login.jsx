import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import styled from '@emotion/styled';
import { supabase } from '../lib/supabaseClient';
import logo from '../assets/Verbo-nbg.png';

/* ============================================================
   STYLED COMPONENTS
   ============================================================ */

const LoginContainer = styled.div`
  display: flex;
  min-height: 100vh;
  width: 100%;
  background: #06050f;
  align-items: center;
  justify-content: center;
  padding: 24px;
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding: 16px;
    align-items: flex-start;
    padding-top: 40px;
  }
`;

const LoginCard = styled.div`
  display: flex;
  width: 100%;
  max-width: 960px;
  min-height: 580px;
  background: #0d0c1d;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6);
  margin: 0 auto;

  @media (max-width: 768px) {
    flex-direction: column;
    min-height: unset;
    box-shadow: none;
    border-radius: 16px;
  }
`;

const LeftSection = styled.div`
  flex: 1;
  background: linear-gradient(145deg, #1e0b4a 0%, #4c1d95 50%, #6d28d9 100%);
  padding: 56px 48px;
  color: white;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;

  &::before {
    content: '';
    position: absolute;
    top: -30%;
    right: -20%;
    width: 70%;
    height: 70%;
    background: radial-gradient(circle, rgba(124, 58, 237, 0.4) 0%, transparent 70%);
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 28px;
    min-height: 140px;
  }
`;

const LeftContent = styled.div`
  position: relative;
  z-index: 1;
`;

const WelcomeTitle = styled.h1`
  font-size: 2.4rem;
  font-weight: 700;
  margin-bottom: 16px;
  letter-spacing: -0.03em;
  line-height: 1.1;
  color: #ffffff;

  @media (max-width: 768px) {
    font-size: 1.6rem;
  }
`;

const WelcomeText = styled.p`
  font-size: 0.95rem;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.6);
  max-width: 300px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const RightSection = styled.div`
  flex: 1;
  background: #0d0c1d;
  padding: 48px 52px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  form {
    width: 100%;
  }

  @media (max-width: 768px) {
    padding: 28px 24px 36px;
  }
`;

const LogoArea = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 28px;

  img {
    width: 65%;
    height: auto;
    object-fit: contain;
    filter: drop-shadow(0 0 14px rgba(167, 139, 250, 0.55)) brightness(1.18);
    margin-bottom: 14px;
  }
`;

const PageTitle = styled.h2`
  font-size: 1.4rem;
  font-weight: 700;
  color: #ededfd;
  letter-spacing: -0.02em;
  margin: 0;
`;

const InputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 44px 12px 16px;
  margin: 6px 0;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
  font-size: 0.95rem;
  color: #ededfd;
  transition: all 0.15s ease;
  box-sizing: border-box;
  font-family: inherit;

  &::placeholder {
    color: #4a4a7a;
  }

  &:focus {
    outline: none;
    background: rgba(255, 255, 255, 0.07);
    border-color: #7c3aed;
    box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.15);
  }
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  color: #4a4a7a;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  transition: color 0.15s;

  &:hover { color: #a78bfa; }
  &:focus { outline: none; }
`;

const RememberForgotRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 12px 0;
`;

const CheckboxContainer = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #8282b8;
  font-size: 0.85rem;
  user-select: none;
`;

const StyledCheckbox = styled.input`
  appearance: none;
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  border: 1.5px solid rgba(255, 255, 255, 0.15);
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.15s;
  flex-shrink: 0;

  &:checked {
    background: #7c3aed;
    border-color: #7c3aed;
  }
`;

const ForgotPasswordLink = styled(Link)`
  color: #a78bfa;
  font-size: 0.85rem;
  text-decoration: none;
  transition: color 0.15s;

  &:hover { color: #ededfd; }
`;

const Button = styled.button`
  width: 100%;
  padding: 13px;
  background: linear-gradient(135deg, #7c3aed, #a78bfa);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 14px;
  transition: all 0.2s ease;
  letter-spacing: 0.02em;
  font-family: inherit;
  box-shadow: 0 4px 14px rgba(124, 58, 237, 0.35);

  &:hover {
    background: linear-gradient(135deg, #6d28d9, #8b5cf6);
    box-shadow: 0 6px 20px rgba(124, 58, 237, 0.45);
    transform: translateY(-1px);
  }

  &:disabled {
    background: rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.3);
    cursor: not-allowed;
    box-shadow: none;
    transform: none;
  }
`;

const GoogleButton = styled.button`
  width: 100%;
  padding: 11px 16px;
  background: rgba(255, 255, 255, 0.05);
  color: #ededfd;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  font-size: 0.92rem;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-bottom: 16px;
  transition: all 0.15s ease;
  font-family: inherit;

  &:hover {
    background: rgba(255, 255, 255, 0.09);
    border-color: rgba(255, 255, 255, 0.18);
  }

  svg { width: 18px; height: 18px; flex-shrink: 0; }
`;

const OrDivider = styled.div`
  display: flex;
  align-items: center;
  margin: 4px 0 12px;
  color: #4a4a7a;
  font-size: 0.8rem;

  &::before, &::after {
    content: '';
    flex: 1;
    border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  }

  span { padding: 0 10px; }
`;

const SignUpLink = styled(Link)`
  display: block;
  text-align: center;
  margin-top: 18px;
  color: #8282b8;
  text-decoration: none;
  font-size: 0.87rem;
  transition: color 0.15s;

  &:hover { color: #a78bfa; }
`;

const SuccessMessage = styled.div`
  color: #06d6a0;
  background: rgba(6, 214, 160, 0.08);
  border: 1px solid rgba(6, 214, 160, 0.2);
  border-radius: 8px;
  padding: 10px 14px;
  margin-bottom: 16px;
  font-size: 0.87rem;
  text-align: center;
`;

const ErrorMessage = styled.div`
  color: #f43f5e;
  background: rgba(244, 63, 94, 0.08);
  border: 1px solid rgba(244, 63, 94, 0.2);
  border-radius: 8px;
  padding: 10px 14px;
  margin-bottom: 16px;
  font-size: 0.87rem;
  text-align: center;
`;

/* ============================================================
   COMPONENT
   ============================================================ */

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.message) setMessage(location.state.message);
    setIsInitialized(true);
  }, [location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'email') setEmail(value);
    if (name === 'password') setPassword(value);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        if (error.message.includes('Invalid login credentials')) {
          setError('Invalid email or password. Please check your credentials and try again.');
        } else if (error.message.includes('Email not confirmed')) {
          setError('Please verify your email address before logging in.');
        } else {
          setError('An error occurred during login. Please try again.');
        }
        return;
      }

      if (!data?.user) {
        setError('No user found with these credentials.');
        return;
      }

      if (!data.user.email_confirmed_at) {
        setError('Please verify your email address before logging in.');
        await supabase.auth.signOut();
        return;
      }

      navigate('/dashboard');
    } catch (error) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.hostname === 'localhost'
            ? 'http://localhost:5173/dashboard'
            : 'https://yaltlxdrppiqlardcxwz.supabase.co/auth/v1/callback',
          queryParams: { access_type: 'offline', prompt: 'consent' },
          scopes: 'email profile',
        },
      });
      if (error) setError('Failed to sign in with Google. Please try again.');
    } catch {
      setError('An unexpected error occurred. Please try again.');
    }
  };

  if (!isInitialized) {
    return <LoginContainer><div style={{ color: 'white', textAlign: 'center' }}>Initializing...</div></LoginContainer>;
  }

  return (
    <LoginContainer>
      <LoginCard>
        <LeftSection>
          <LeftContent>
            <WelcomeTitle>Welcome Back!</WelcomeTitle>
            <WelcomeText>
              Sign in to continue to your account and access all features.
              We're glad to see you again!
            </WelcomeText>
          </LeftContent>
        </LeftSection>

        <RightSection>
          <LogoArea>
            <img src={logo} alt="VERBO Logo" />
            <PageTitle>Login</PageTitle>
          </LogoArea>

          {message && <SuccessMessage>{message}</SuccessMessage>}
          {error && <ErrorMessage>{error}</ErrorMessage>}

          <GoogleButton type="button" onClick={handleGoogleLogin}>
            <svg viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Sign in with Google
          </GoogleButton>

          <OrDivider><span>OR</span></OrDivider>

          <form onSubmit={handleSubmit}>
            <Input
              type="email"
              name="email"
              placeholder="Email address"
              value={email}
              onChange={handleChange}
              required
            />
            <InputWrapper>
              <Input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Password"
                value={password}
                onChange={handleChange}
                required
              />
              <PasswordToggle type="button" onClick={togglePasswordVisibility} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                )}
              </PasswordToggle>
            </InputWrapper>

            <RememberForgotRow>
              <CheckboxContainer>
                <StyledCheckbox type="checkbox" />
                Remember me
              </CheckboxContainer>
              <ForgotPasswordLink to="/forgot-password">Forgot password?</ForgotPasswordLink>
            </RememberForgotRow>

            <Button type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Login'}
            </Button>
          </form>

          <SignUpLink to="/signup">Don't have an account? Sign up</SignUpLink>
        </RightSection>
      </LoginCard>
    </LoginContainer>
  );
};

export default Login;
