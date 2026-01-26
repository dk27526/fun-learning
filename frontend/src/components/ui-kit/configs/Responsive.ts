import { ResponsiveConfigType } from "./types";

export const BREAKPOINTS = {
  sm: 744,
  md: 834,
  lg: 1024,
  xl: 1440,
};

export const CONTENT_MAX_WIDTH = {
  sm: 696,
  md: 786,
  lg: 864,
  xl: 1200,
};

export const DEFAULT_RESPONSIVE_CONFIGS: ResponsiveConfigType = {
  breakpoints: BREAKPOINTS,
  contentMaxWidth: CONTENT_MAX_WIDTH,
};
