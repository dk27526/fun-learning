import { ReactElement } from "react";

import { ALERT_SECTION_SIZES, ALERT_SECTION_VARIANTS } from "./AlertSection";
import { BUTTON_SIZES, BUTTON_VARIANTS } from "./Button";
import { KEY_COLORS, PRIMITIVE_COLORS } from "./Color";
import { INPUT_VARIANTS } from "./Input";
import { SEGMENT_TAB_VARIANTS } from "./SegmentTab";
import { TYPO_VARIANTS, TYPO_FONT_WEIGHTS, OPACITY_VARIANTS, TYPO_FONT_FAMILY_BY_WEIGHTS } from "./Typography";
import { STATUS_VARIANTS, STATUS_TYPES } from "./Status";
import { UNDERLINE_TAB_VARIANTS } from "./UnderlineTab";
import { SWITCH_VARIANTS } from "./Switch";
import { CHECKBOX_VARIANTS } from "./CheckBox";
import { RADIO_VARIANTS } from "./Radio";
import { INLINE_SELECT_ITEM_SIZES } from "./InlineSelect";
import { TAG_VARIANTS } from "./Tag";
import { BREAKPOINTS, CONTENT_MAX_WIDTH } from "./Responsive";
import { COUNTDOWN_TIMER_SIZES } from "./CountdownTimer";
import { DROPDOWN_VARIANTS } from "./Dropdown";
import { BADGE_VARIANTS, RIBBON_VARIANTS } from "./Badge";
import { TAB_VARIANTS } from "./Tabs";
import { TOAST_POSITIONS } from "./Toast";
import { LOADING_INDICATOR_VARIANTS } from "./LoadingIndicator";
import { STEPPER_THEME_VARIANTS, STEPPER_SIZE_VARIANTS } from "./Stepper";
import { EMPTY_SIZE_VARIANTS } from "./Empty";
import { SEARCH_BAR_VARIANTS } from "./SearchBar";
import { PAGINATION_SIZES } from "./Pagination";
import { TEXT_AREA_VARIANTS } from "./TextArea";
import { MULTI_UPLOAD_SIZES } from "./MultiUpload";

export type TypoVariantValue = {
  fontSize: number;
  lineHeight: number;
  fontWeight: number;
};

export type TypoVariants = typeof TYPO_VARIANTS;
export type TypoVariantName = keyof TypoVariants; // d1, d2, d3 ...
export type TypoFontWeights = typeof TYPO_FONT_WEIGHTS;
export type OpacityVaritants = typeof OPACITY_VARIANTS;
export type TypoFontFamilies = typeof TYPO_FONT_FAMILY_BY_WEIGHTS;

export interface TypographyConfigType {
  variants: TypoVariants;
  fontFamily: string;
  fontFamilies: TypoFontFamilies;
  defaultColor: ColorNameType;
  defaultType: keyof TypoVariants;
  disableFontWeightProps: boolean;
  fontWeights: TypoFontWeights;
  opacityVariants: OpacityVaritants;
}

export type KeyColors = typeof KEY_COLORS;
export type KeyColorName = keyof KeyColors;

export type PrimitiveColors = typeof PRIMITIVE_COLORS;
export type PrimitiveColorName = keyof PrimitiveColors;

export type Colors = KeyColors & PrimitiveColors;
export type ColorNameType = keyof Colors;

export type InputVariants = typeof INPUT_VARIANTS;
export type InputVariantName = keyof InputVariants;

export type TextAreaVariants = typeof TEXT_AREA_VARIANTS;

export interface InputConfigType {
  variants: InputVariants;
  borderRadius: number,
  textColor: ColorNameType,
  borderColor: ColorNameType,
  borderWidth: number,
  backgroundColor: ColorNameType,
  onFocusBorderColor: ColorNameType,
  onErrorColor: ColorNameType,
  disabledBackgroundColor: ColorNameType,
  disabledOpacity: number,
  errorTextFontSize: TypoVariantName,
  labelType: TypoVariantName,
  labelColor: ColorNameType,
  maxLengthLabelType: TypoVariantName,
  maxLengthLabelColor: ColorNameType,
  placeholderColor: ColorNameType,
  infoBackgroundColor: ColorNameType,
  infoTextType: TypoVariantName,
  infoTextColor: ColorNameType,
  fontFamily: string,
}

export type TextAreaConfigType = {
  variants: TextAreaVariants,
} & Omit<InputConfigType, "variants">

export type SearchBarVariants = typeof SEARCH_BAR_VARIANTS;
export type SearchBarVariantName = keyof SearchBarVariants;

export interface SearchBarConfigType {
  variants: SearchBarVariants;
  borderRadius: number,
  textColor: ColorNameType,
  borderColor: ColorNameType,
  borderWidth: number,
  backgroundColor: ColorNameType,
  onFocusBorderColor: ColorNameType,
  onValuedBorderColor: ColorNameType,
  placeholderColor: ColorNameType,
  fontFamily: string,
}

export interface OTPInputConfigType {
  borderRadius: number,
  borderWidth: number,
  borderColor: ColorNameType,
  backgroundColor: ColorNameType,
  onFocusBorderColor: ColorNameType,
  onErrorBorderColor: ColorNameType,
  itemWidth: number,
  itemHeight: number,
}

export type CheckboxVariants = typeof CHECKBOX_VARIANTS;

export interface CheckBoxConfigType {
  variants: CheckboxVariants,
  roundBorderRadius: number;
  borderColor: string;
  activeBorderColor?: string;
  activeBackgroundColor?: string;
  hoverBackgroundColor?: string;
  circleActiveBackgroundColor?: string;
  circleHoverBackgroundColor?: string;
  outlineColor?: string;
  disabledOpacity: number;
  checkIconColor: ColorNameType;
  circleCheckIconColor: ColorNameType;
}

export type RadioVariants = typeof RADIO_VARIANTS;

export interface RadioConfigType {
  variants: RadioVariants,
  borderColor: string;
  activeBorderColor?: string;
  activeBackgroundColor?: string;
  hoverBackgroundColor?: string;
  outlineColor?: string;
  disabledOpacity: number;
  circleColor: string;
}

export type StatusVariants = typeof STATUS_VARIANTS;
export type StatusTypes = typeof STATUS_TYPES;
export type StatusSizeName = keyof StatusVariants;

export interface StatusConfigType {
  variants: StatusVariants;
  defaultSize: StatusSizeName;
  types: StatusTypes;
  borderRadius: number;
}

export type SegmentTabVariants = typeof SEGMENT_TAB_VARIANTS;
export type SegmentTabSizeName = keyof SegmentTabVariants;

export interface SegmentTabConfigType {
  variants: SegmentTabVariants,
  defaultSize: SegmentTabSizeName,
  containerBackgroundColor: ColorNameType,
  innerBackgroundColor: ColorNameType,
  activeTextColor: ColorNameType,
  textColor: ColorNameType,
  shadowColor: string,
  containerBorderRadius: number,
  tabBorderRadius: number,
  containerRoundedBorderRadius: number,
  tabRoundedBorderColor: ColorNameType,
}

export type UnderlineTabVariants = typeof UNDERLINE_TAB_VARIANTS;
export type UnderlineTabSizeName = keyof UnderlineTabVariants;

export interface UnderlineTabConfigType {
  variants: UnderlineTabVariants,
  defaultSize: UnderlineTabSizeName,
  tabSpacing: number,
  activeColor: ColorNameType,
  inactiveColor: ColorNameType,
  borderBottomColor: ColorNameType,
  disabledOpacity: number,
  underlineThickness: number,
}

export type ButtonVariants = typeof BUTTON_VARIANTS;
export type ButtonTypeName = keyof ButtonVariants;
export type ButtonSizes = typeof BUTTON_SIZES;
export type ButtonSizeName = keyof ButtonSizes;

export interface ButtonConfigType {
  variants: ButtonVariants,
  sizes: ButtonSizes,
  defaultSize: ButtonSizeName,
  defaultType: ButtonTypeName,
  loadingOpacity: number,
  disableOpacity: number,
  borderRadius: number,
}

export type AlertSectionVariants = typeof ALERT_SECTION_VARIANTS;
export type AlertSectionTypeName = keyof AlertSectionVariants;

export type AlertSectionSizes = typeof ALERT_SECTION_SIZES;
export type AlertSectionSizeName = keyof AlertSectionSizes;

export interface AlertSectionConfigType {
  variants: AlertSectionVariants,
  sizes: AlertSectionSizes,
  borderRadius: number,
}

export type SwitchVariants = typeof SWITCH_VARIANTS;

export interface SwitchConfigType {
  variants: SwitchVariants;
  backgroundActiveColor: string;
  backgroundInactiveColor: string;
  hoverBackgroundColor: string;
  disabledBackgroundColor: string;
  thumbColor: string;
}

export interface BoxConfigType {
  defaultBorderRadius: number,
  shadowOffset: {
    width: number,
    height: number,
  },
  shadowRadius: number,
  shadowColor: string,
  shadowOpacity: number,
  elevation: number,
}

export type InlineSelectItemSizes = typeof INLINE_SELECT_ITEM_SIZES;
export type InlineSelectItemSizeName = keyof InlineSelectItemSizes;

type FlexAlignType = "flex-start" | "flex-end" | "center" | "stretch" | "baseline";

export interface InlineSelectConfigType {
  sizes: InlineSelectItemSizes,
  itemSpacing: string,
  itemSize: InlineSelectItemSizeName,
  itemBorderWidth: number,
  itemBorderRadius: number,
  itemAlign: FlexAlignType,
  selectedColor: ColorNameType,
  selectedBackgroundColor: ColorNameType,
  unselectedBackgroundColor: ColorNameType,
  unselectedBorderColor: ColorNameType,
}

export interface StepperConfigType {
  themeVariants: typeof STEPPER_THEME_VARIANTS;
  sizeVariants: typeof STEPPER_SIZE_VARIANTS;
  stepIndicatorActiveColor: ColorNameType;
  stepIndicatorInactiveColor: ColorNameType;
  outlineColor: string;
  activeOutlineColor: string;
  borderWidth: number;
  contentColor: ColorNameType;
  activeContentColor: ColorNameType;
}

export type TagVariants = typeof TAG_VARIANTS;

export interface TagConfigType {
  variants: TagVariants;
  backgroudColor: ColorNameType;
  borderColor: ColorNameType;
  borderRadius: number;
  textColor: ColorNameType;
  closeIconColor: ColorNameType;
}

export interface ChatBoxConfigType {
  backgroundColor: ColorNameType,
  inputButtonBgColor: ColorNameType,
  sendIconColor: ColorNameType,
  galleryIconColor: ColorNameType,
  dateLabelFormat: string,
  avatarBgColor: ColorNameType,
  avatarLabelType: TypoVariantName,
  avatarLabelColor: ColorNameType,
  myMessageBgColor: ColorNameType,
  otherMessageBgColor: ColorNameType,
  messageLabelColor: ColorNameType,
  timeLabelColor: ColorNameType,
}

export interface FilledTabConfigType {
  activeTabBackgroundColor: ColorNameType;
  inactiveTabBackgroundColor: ColorNameType;
  activeTabBorderColor: ColorNameType;
  inactiveTabBorderColor: ColorNameType;
  activeTextColor: ColorNameType;
  inactiveTextColor: ColorNameType;
  spaceSize: string;
}

export interface AccordionConfigType {
  backgroundColor: ColorNameType;
  arrowColor: ColorNameType;
  padding: number;
  borderWidth: number;
  borderColor: ColorNameType;
}

export type Breakpoints = typeof BREAKPOINTS;
export type BreakpointName = keyof Breakpoints;

export type ContentMaxWidths = typeof CONTENT_MAX_WIDTH;

export interface ResponsiveConfigType {
  breakpoints: Breakpoints;
  contentMaxWidth: ContentMaxWidths;
}

export interface TooltipConfigType {
  backgroundColor: string;
  borderRadius: number;
  titleLabelType: TypoVariantName;
  messageLabelType: TypoVariantName;
  closeIconColor: ColorNameType;
  shadowStyle: ShadowProps;
}

export interface ShadowProps {
  shadowOffset?: {
    width: number,
    height: number,
  },
  shadowRadius?: number,
  shadowColor?: string,
  shadowOpacity?: number,
  elevation?: number,
}

export interface PopoverConfigType {
  backgroundColor: ColorNameType;
  minHeight: number;
  shadowStyle: ShadowProps;
  borderRadius: number;
}

export interface ModalConfigType {
  bodyBackgroundColor: string;
  backdropBackgroundColor?: string;
  borderRadius: number;
}

export type BadgeVariants = typeof BADGE_VARIANTS;
export type RibbonVariants = typeof RIBBON_VARIANTS;

export interface  BadgeConfigType {
  variants: BadgeVariants;
  ribbonVariants: RibbonVariants;
  dotSize: number;
  dotBackgroundColor: ColorNameType;
  labelColor: ColorNameType;
  backgroundColor: ColorNameType;
  circleBorderRadius: number;
  roundedBorderRadius: number;
  ribbonBorderRadius: number;
}

export interface BottomSheetConfigType {
  headerBackgroundColor: ColorNameType;
  headerBorderColor: string;
  bodyBackgroundColor: ColorNameType;
  footerBackgroundColor: ColorNameType;
  titleType: TypoVariantName;
  btnCloseColor?: ColorNameType;
  btnCloseSize: number;
  backdropBackgroundColor?: string;
  borderRadius: number;
}

export type CountdownTimerSizes = typeof COUNTDOWN_TIMER_SIZES;
export type CountdownTimerSizeName = keyof CountdownTimerSizes;
export type CountdownTimerType = "box" | "text";
export type TextFontWeight = "regular" | "medium" | "semibold" | "bold";

export interface CountdownTimerConfigType {
  sizes: CountdownTimerSizes;
  itemSpacing: string;
  itemBackgroundColor: ColorNameType;
  itemTextFontWeight: TextFontWeight;
}

export type DropdownVariants = typeof DROPDOWN_VARIANTS;

export interface DropdownConfigType {
  variants: DropdownVariants;
  borderRadius: number,
  borderColor: ColorNameType;
  toggleLabelColor: ColorNameType;
  onErrorColor: ColorNameType;
  disabledOpacity: number;
  errorTextFontSize: TypoVariantName;
  selectedOptionBgColor: ColorNameType;
  iconCheckedColor: ColorNameType;
  iconArrowColor: ColorNameType;
  borderWidth: number,
}

export interface ProgressConfigType {
  backgroundColor: ColorNameType;
  gradientBackgroundColor: string;
  activeColor: ColorNameType;
  borderRadius: number;
  labelType: TypoVariantName;
  labelColor: ColorNameType;
  height: number;
}

export type TabVariants = typeof TAB_VARIANTS;
export type TabSizeName = keyof TabVariants;

export interface TabsConfigType {
  variants: TabVariants,
  defaultSize: TabSizeName,
  borderRadius: number,
  activeBackgroundColor: ColorNameType,
  activeLabelColor: ColorNameType,
  underlineColor: ColorNameType,
  inactiveLabelColor: ColorNameType,
  inactiveBackgroundColor: ColorNameType,
  underlineThickness: number,
  disabledOpacity: number,
}

export interface UploadConfigType {
  borderRadius: number;
  borderColor: ColorNameType;
  activeBorderColor: ColorNameType;
  iconOutlineBackgroundColor: ColorNameType;
  uploadPaddingHorizontal: number;
  uploadPaddingVertical: number;
  backgroundColor: ColorNameType;
  disabledBackgroundColor: ColorNameType;
  errorTextColor: ColorNameType;
  errorBorderColor: ColorNameType;
  errorBackgroundColor: ColorNameType;
  iconBackgroundColor: ColorNameType;
  errorIconBackgroundColor: ColorNameType;
  listPaddingHorizontal: number;
  listPaddingVertical: number;
  fileNameType: TypoVariantName;
  fileNameColor: ColorNameType;
  fileSizeType: TypoVariantName;
  fileSizeColor: ColorNameType;
  baseURL?: string;
  uploadIcon?: ReactElement;
  trashIconError?: ReactElement;
  trashIcon?: ReactElement;
  uploadThumbnailImageIcon?: ReactElement;
  uploadThumbnailVideoIcon?: ReactElement;
  uploadThumbnailFileIcon?: ReactElement;
}

export type MultiUploadSizes = typeof MULTI_UPLOAD_SIZES;
export interface MultiUploadConfigType {
  sizes: MultiUploadSizes,
  borderColor: ColorNameType;
  activeBorderColor: ColorNameType;
  backgroundColor: ColorNameType;
  addIconColor: ColorNameType;
  listPaddingHorizontal: number;
  listPaddingVertical: number;
  baseURL?: string;
  disabledOpacity?: number;
}

export type PaginationSizes = typeof PAGINATION_SIZES;
export interface  PaginationConfigType {
  sizes: PaginationSizes,
  borderColor: ColorNameType;
  textColor: ColorNameType;
  activeTextColor: ColorNameType;
  backgroundColor: ColorNameType;
  activeBackgroundColor: ColorNameType;
  labelType: TypoVariantName;
  borderRadius: number;
}

export type ToastPositions = typeof TOAST_POSITIONS;

export interface ToastConfigType {
  positions: ToastPositions,
  backgroundColor: ColorNameType;
  borderRadius: number;
  titleColor: ColorNameType;
  messageColor: ColorNameType;
}

export type LoadingIndicatorVariants = typeof LOADING_INDICATOR_VARIANTS;

export interface  LoadingIndicatorConfigType {
  variants: LoadingIndicatorVariants;
  color: ColorNameType;
  textColor: ColorNameType;
}

export interface EmptyConfigType {
  variants: typeof EMPTY_SIZE_VARIANTS;
  titleColor: ColorNameType;
  circleColor: ColorNameType;
  circleColorOpacity: string;
}

export interface NumericInputConfigType {
  inputTextColor: ColorNameType;
  keyTextColor: ColorNameType;
  placeholderTextColor: ColorNameType;
  keyBackgroundColor: ColorNameType;
  numpadBackgroundColor: ColorNameType;
  inputSize: number;
  keyHeight: number;
  keyBorderRadius: number;
  backspaceSize: number;
  keyInputType: TypoVariantName;
}
