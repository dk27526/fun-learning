import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
  User,
  ConfirmationResult
} from 'firebase/auth';
import { auth } from '../../../firebaseConfig';

class AuthService {
  private recaptchaVerifier: RecaptchaVerifier | null = null;
  private confirmationResult: ConfirmationResult | null = null;

  initializeRecaptcha() {
    if (this.recaptchaVerifier) {
      this.recaptchaVerifier.clear();
    }
    
    this.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
      size: 'invisible',
      callback: () => {
        // reCAPTCHA solved, allow signInWithPhoneNumber.
      },
    });

    return this.recaptchaVerifier;
  }

  async sendOTP(phoneNumber: string) {
    if (!this.recaptchaVerifier) {
      this.initializeRecaptcha();
    }

    // Format phone number to E.164 format
    const formattedNumber = phoneNumber.startsWith('+') 
      ? phoneNumber 
      : `+${phoneNumber.replace(/\D/g, '')}`; // Remove non-digits

    try {
      this.confirmationResult = await signInWithPhoneNumber(
        auth,
        formattedNumber,
        this.recaptchaVerifier!
      );
      return this.confirmationResult;
    } catch (error) {
      console.error('Error sending OTP:', error);
      throw error;
    }
  }

  async verifyOTP(code: string) {
    if (!this.confirmationResult) {
      throw new Error('No verification in progress');
    }

    try {
      const result = await this.confirmationResult.confirm(code);
      this.confirmationResult = null; // Clear after successful verification
      return result.user;
    } catch (error) {
      console.error('Error verifying OTP:', error);
      throw error;
    }
  }

  async signOut() {
    await auth.signOut();
  }

  onAuthStateChanged(callback: (user: User | null) => void) {
    return auth.onAuthStateChanged(callback);
  }

  clearRecaptcha() {
    if (this.recaptchaVerifier) {
      this.recaptchaVerifier.clear();
      this.recaptchaVerifier = null;
    }
    this.confirmationResult = null;
  }
}

export default new AuthService();
