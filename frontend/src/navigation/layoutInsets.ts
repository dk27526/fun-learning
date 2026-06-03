export const BOTTOM_BAR_HEIGHT = 70;
export const BOTTOM_BAR_MARGIN = 16;

/** Legacy constant: bottom inset for scroll content above tab bar (excludes home indicator). */
export const BOTTOM_BAR_SCROLL_PADDING = BOTTOM_BAR_MARGIN + BOTTOM_BAR_HEIGHT + 12;

/** Full scroll padding including device home-indicator inset. */
export const bottomBarContentPadding = (insetsBottom: number) =>
  insetsBottom + BOTTOM_BAR_SCROLL_PADDING;
