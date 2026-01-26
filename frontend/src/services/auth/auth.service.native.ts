import { 
  signInWithPhoneNumber,
  PhoneAuthProvider,
  User,
  signInWithEmailAndPassword,
  ConfirmationResult
} from 'firebase/auth';
import { auth } from '../../../firebaseConfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

class AuthService {
  private confirmationResult: ConfirmationResult | null = null;

  async sendOTP(phoneNumber: string) {
    try {
      // Format phone number to E.164 format
      const formattedNumber = this.formatPhoneNumber(phoneNumber);

      // On native, we don't need reCAPTCHA
      this.confirmationResult = await signInWithPhoneNumber(
        auth,
        formattedNumber
      );
      
      return this.confirmationResult;
    } catch (error: any) {
      console.error('Error sending OTP:', error);
      throw new Error(error.message || 'Failed to send OTP');
    }
  }

  async verifyOTP(code: string) {
    try {
      if (!this.confirmationResult) {
        throw new Error('No verification in progress');
      }

      const result = await this.confirmationResult.confirm(code);
      this.confirmationResult = null;
      
      return result.user;
    } catch (error: any) {
      console.error('Error verifying OTP:', error);
      throw new Error(error.message || 'Invalid OTP');
    }
  }

  private formatPhoneNumber(phoneNumber: string): string {
    // Remove all non-digit characters
    const digits = phoneNumber.replace(/\D/g, '');
    
    // If number doesn't start with country code, assume it's US (+1)
    if (!digits.startsWith('1')) {
      return `+1${digits}`;
    }
    
    return `+${digits}`;
  }

  async signInWithEmail(email: string, password: string) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  async signOut() {
    await auth.signOut();
  }

  onAuthStateChanged(callback: (user: User | null) => void) {
    return auth.onAuthStateChanged(callback);
  }

  // These methods are not needed for native but kept for interface compatibility
  initializeRecaptcha() {
    // No-op for native
  }

  clearRecaptcha() {
    // No-op for native
  }
} 

export default new AuthService();
