import { useWindowDimensions, PixelRatio, Dimensions } from 'react-native';

const GUIDELINE_BASE_WIDTH = 375;   // iPhone X width
const GUIDELINE_BASE_HEIGHT = 812;  // iPhone X height

/**
 * Compute a responsive font size based on current device window size.
 * Uses the smaller scale of width/height to preserve aspect and compensates for FontScale.
 */
export function rf(size: number, opts?: { min?: number; max?: number }) {
    const { width, height } = Dimensions.get('window');
    const scale = Math.min(width / GUIDELINE_BASE_WIDTH, height / GUIDELINE_BASE_HEIGHT);
    const fontScale = PixelRatio.getFontScale ? PixelRatio.getFontScale() : 1;
    const raw = size * scale / fontScale;
    const min = opts?.min ?? size * 0.7;
    const max = opts?.max ?? size * 1.3;
    return Math.max(min, Math.min(max, Math.round(raw)));
}

/**
 * Hook variant that updates on orientation/size changes.
 */
export function useRF(size: number, opts?: { min?: number; max?: number }) {
    const { width, height } = useWindowDimensions();
    const scale = Math.min(width / GUIDELINE_BASE_WIDTH, height / GUIDELINE_BASE_HEIGHT);
    const fontScale = PixelRatio.getFontScale ? PixelRatio.getFontScale() : 1;
    const raw = size * scale / fontScale;
    const min = opts?.min ?? size * 0.7;
    const max = opts?.max ?? size * 1.3;
    return Math.max(min, Math.min(max, Math.round(raw)));
}

