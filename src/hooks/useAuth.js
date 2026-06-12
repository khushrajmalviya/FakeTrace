import { useState, useEffect } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  RecaptchaVerifier,
  onAuthStateChanged,
  signOut,
} from 'firebase/auth';
import { auth } from '../firebase';

export default function useAuth() {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true);   // true until Firebase responds
  const [error, setError]     = useState(null);

  // ── Listen to auth state changes ──
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  // ── Email Sign Up ──
  const signUp = async (email, password) => {
    setError(null);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError(err.message);
    }
  };

  // ── Email Sign In ──
  const signIn = async (email, password) => {
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError(err.message);
    }
  };

  // ── Phone — Send OTP ──
  const sendOTP = async (phoneNumber) => {
    setError(null);
    try {
      // Clear previous recaptcha if any
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = null;
      }
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        'recaptcha-container',
        { size: 'invisible' }
      );
      const confirmation = await signInWithPhoneNumber(auth, phoneNumber, window.recaptchaVerifier);
      return confirmation; // caller must call confirmation.confirm(otp)
    } catch (err) {
      setError(err.message);
      return null;
    }
  };

  // ── Logout ──
  const logout = async () => {
    await signOut(auth);
  };

  return { user, loading, error, signUp, signIn, sendOTP, logout };
}
