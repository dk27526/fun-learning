import React, { createContext, ReactNode, useContext, useMemo } from "react";
import {
  CheckBoxConfigType,
  RadioConfigType,
  Colors,
  InputConfigType,
  SegmentTabConfigType,
  TypographyConfigType,
  UnderlineTabConfigType,
  StatusConfigType,
  ButtonConfigType,
  AlertSectionConfigType,
  SwitchConfigType,
  BoxConfigType,
  InlineSelectConfigType,
  StepperConfigType,
  TagConfigType,
  ChatBoxConfigType,
  FilledTabConfigType,
  AccordionConfigType,
  ResponsiveConfigType,
  TooltipConfigType,
  OTPInputConfigType,
  PopoverConfigType,
  ToastConfigType,
  ModalConfigType,
  BottomSheetConfigType,
  CountdownTimerConfigType,
  DropdownConfigType,
  BadgeConfigType,
  ProgressConfigType,
  TabsConfigType,
  UploadConfigType,
  MultiUploadConfigType,
  PaginationConfigType,
  LoadingIndicatorConfigType,
  EmptyConfigType,
  NumericInputConfigType,
  SearchBarConfigType,
  TextAreaConfigType,
} from "../../configs/types";
import { DEFAULT_TYPO_CONFIGS } from "../../configs/Typography";
import { COLORS } from "../../configs/Color";
import { DEFAULT_INPUT_CONFIGS } from "../../configs/Input";
import { DEFAULT_CHECKBOX_CONFIGS } from "../../configs/CheckBox";
import { DEFAULT_RADIO_CONFIGS } from "../../configs/Radio";
import { DEFAULT_RESPONSIVE_CONFIGS } from "../../configs/Responsive";
import { DEFAULT_STATUS_CONFIGS } from "../../configs/Status";
import { DEFAULT_SEGMENT_TAB_CONFIGS } from "../../configs/SegmentTab";
import { DEFAULT_UNDERLINE_TAB_CONFIGS } from "../../configs/UnderlineTab";
import { DEFAULT_BUTTON_CONFIGS } from "../../configs/Button";
import { DEFAULT_ALERT_SECTION_CONFIGS } from "../../configs/AlertSection";
import { DEFAULT_SWITCH_CONFIGS } from "../../configs/Switch";
import { DEFAULT_BOX_CONFIGS, DEFAULT_INLINE_SELECT_CONFIGS, DEFAULT_TABS_CONFIGS, DEFAULT_TOOLTIP_CONFIGS } from "../../configs";
import { DEFAULT_STEPPER_CONFIGS } from "../../configs/Stepper";
import { DEFAULT_TAG_CONFIGS } from "../../configs/Tag";
import { DEFAULT_CHATBOX_CONFIGS } from "../../configs/ChatBox";
import { DEFAULT_FILLED_TAB_CONFIGS } from "../../configs/FilledTab";
import { DEFAULT_ACCORDION_CONFIGS } from "../../configs/Accordion";
import { DEFAULT_OTP_INPUT_CONFIGS } from "../../configs/OTPInput";
import { DEFAULT_POPOVER_CONFIGS } from "../../configs/Popover";
import { DEFAULT_TOAST_CONFIGS } from "../../configs/Toast";
import { DEFAULT_MODAL_CONFIGS } from "../../configs/Modal";
import { DEFAULT_BOTTOM_SHEET_CONFIGS } from "../../configs/BottomSheet";
import { DEFAULT_COUNTDOWN_TIMER_CONFIGS } from "../../configs/CountdownTimer";
import { DEFAULT_DROPDOWN_CONFIGS } from "../../configs/Dropdown";
import { DEFAULT_BADGE_CONFIGS } from "../../configs/Badge";
import { DEFAULT_PROGRESS_CONFIGS } from "../../configs/Progress";
import { DEFAULT_UPLOAD_CONFIGS } from "../../configs/Upload";
import { DEFAULT_MULTI_UPLOAD_CONFIGS } from "../../configs/MultiUpload";
import { DEFAULT_PAGINATION_CONFIGS } from "../../configs/Pagination";
import { DEFAULT_LOADING_INDICATOR_CONFIGS } from "../../configs/LoadingIndicator";
import { DEFAULT_EMPTY_CONFIGS } from "../../configs/Empty";
import { DEFAULT_NUMERIC_INPUT_CONFIGS } from "../../configs/NumericInput";
import { DEFAULT_SEARCH_BAR_CONFIGS } from "../../configs/SearchBar";
import { DEFAULT_TEXT_AREA_CONFIGS } from "../../configs/TextArea";

interface ConfigContextValues {
  typography: TypographyConfigType;
  colors: Colors;
  input: InputConfigType;
  textArea: TextAreaConfigType;
  checkbox: CheckBoxConfigType;
  radio: RadioConfigType;
  status: StatusConfigType;
  segmentTab: SegmentTabConfigType;
  underlineTab: UnderlineTabConfigType;
  button: ButtonConfigType;
  alertSection: AlertSectionConfigType;
  switch: SwitchConfigType;
  box: BoxConfigType;
  inlineSelect: InlineSelectConfigType;
  stepper: StepperConfigType;
  tag: TagConfigType;
  chatbox: ChatBoxConfigType;
  filledTab: FilledTabConfigType;
  accordion: AccordionConfigType;
  responsive: ResponsiveConfigType;
  tooltip: TooltipConfigType;
  otpInput: OTPInputConfigType;
  popover: PopoverConfigType;
  toast: ToastConfigType;
  modal: ModalConfigType;
  bottomSheet: BottomSheetConfigType;
  countdownTimer: CountdownTimerConfigType;
  dropdown: DropdownConfigType;
  badge: BadgeConfigType;
  progress: ProgressConfigType;
  tabs: TabsConfigType;
  upload: UploadConfigType;
  multiUpload: MultiUploadConfigType;
  pagination: PaginationConfigType;
  loadingIndicator: LoadingIndicatorConfigType;
  empty: EmptyConfigType;
  numericInput: NumericInputConfigType;
  searchBar: SearchBarConfigType;
}

export const ConfigContext = createContext<ConfigContextValues>({
  typography: DEFAULT_TYPO_CONFIGS,
  colors: COLORS,
  input: DEFAULT_INPUT_CONFIGS,
  textArea: DEFAULT_TEXT_AREA_CONFIGS,
  checkbox: DEFAULT_CHECKBOX_CONFIGS,
  radio: DEFAULT_RADIO_CONFIGS,
  status: DEFAULT_STATUS_CONFIGS,
  segmentTab: DEFAULT_SEGMENT_TAB_CONFIGS,
  underlineTab: DEFAULT_UNDERLINE_TAB_CONFIGS,
  button: DEFAULT_BUTTON_CONFIGS,
  alertSection: DEFAULT_ALERT_SECTION_CONFIGS,
  switch: DEFAULT_SWITCH_CONFIGS,
  box: DEFAULT_BOX_CONFIGS,
  inlineSelect: DEFAULT_INLINE_SELECT_CONFIGS,
  stepper: DEFAULT_STEPPER_CONFIGS,
  tag: DEFAULT_TAG_CONFIGS,
  chatbox: DEFAULT_CHATBOX_CONFIGS,
  filledTab: DEFAULT_FILLED_TAB_CONFIGS,
  accordion: DEFAULT_ACCORDION_CONFIGS,
  responsive: DEFAULT_RESPONSIVE_CONFIGS,
  tooltip: DEFAULT_TOOLTIP_CONFIGS,
  otpInput: DEFAULT_OTP_INPUT_CONFIGS,
  popover: DEFAULT_POPOVER_CONFIGS,
  modal: DEFAULT_MODAL_CONFIGS,
  bottomSheet: DEFAULT_BOTTOM_SHEET_CONFIGS,
  countdownTimer: DEFAULT_COUNTDOWN_TIMER_CONFIGS,
  dropdown: DEFAULT_DROPDOWN_CONFIGS,
  badge: DEFAULT_BADGE_CONFIGS,
  progress: DEFAULT_PROGRESS_CONFIGS,
  tabs: DEFAULT_TABS_CONFIGS,
  upload: DEFAULT_UPLOAD_CONFIGS,
  multiUpload: DEFAULT_MULTI_UPLOAD_CONFIGS,
  pagination: DEFAULT_PAGINATION_CONFIGS,
  toast: DEFAULT_TOAST_CONFIGS,
  loadingIndicator: DEFAULT_LOADING_INDICATOR_CONFIGS,
  empty: DEFAULT_EMPTY_CONFIGS,
  numericInput: DEFAULT_NUMERIC_INPUT_CONFIGS,
  searchBar: DEFAULT_SEARCH_BAR_CONFIGS,
});

type ThemProviderProps = {
  children: ReactNode;
  colors?: Colors;
  typography?: TypographyConfigType;
  input?: InputConfigType;
  textArea?: TextAreaConfigType;
  checkbox?: CheckBoxConfigType;
  radio?: RadioConfigType;
  status?: StatusConfigType;
  segmentTab?: SegmentTabConfigType;
  underlineTab?: UnderlineTabConfigType;
  button?: ButtonConfigType;
  alertSection?: AlertSectionConfigType;
  switch?: SwitchConfigType;
  box?: BoxConfigType;
  inlineSelect?: InlineSelectConfigType;
  stepper?: StepperConfigType;
  tag?: TagConfigType;
  chatbox?: ChatBoxConfigType;
  filledTab?: FilledTabConfigType;
  accordion?: AccordionConfigType;
  responsive?: ResponsiveConfigType;
  tooltip?: TooltipConfigType;
  otpInput?: OTPInputConfigType;
  popover?: PopoverConfigType;
  toast?: ToastConfigType;
  modal?: ModalConfigType;
  bottomSheet?: BottomSheetConfigType;
  countdownTimer?: CountdownTimerConfigType;
  dropdown?: DropdownConfigType;
  badge?: BadgeConfigType;
  progress?: ProgressConfigType;
  tabs?: TabsConfigType;
  upload?: UploadConfigType;
  multiUpload?: MultiUploadConfigType;
  pagination?: PaginationConfigType;
  loadingIndicator?: LoadingIndicatorConfigType;
  empty?: EmptyConfigType;
  numericInput?: NumericInputConfigType;
  searchBar?: SearchBarConfigType;
};

export const ConfigProvider = React.memo((props: ThemProviderProps) => {
  const { children, ...restProps } = props;
  const contextValue = useMemo(() => ({
    typography: restProps.typography || DEFAULT_TYPO_CONFIGS,
    colors: restProps.colors || COLORS,
    input: restProps.input || DEFAULT_INPUT_CONFIGS,
    textArea: restProps.textArea || DEFAULT_TEXT_AREA_CONFIGS,
    checkbox: restProps.checkbox || DEFAULT_CHECKBOX_CONFIGS,
    radio: restProps.radio || DEFAULT_RADIO_CONFIGS,
    status: restProps.status || DEFAULT_STATUS_CONFIGS,
    segmentTab: restProps.segmentTab || DEFAULT_SEGMENT_TAB_CONFIGS,
    underlineTab: restProps.underlineTab || DEFAULT_UNDERLINE_TAB_CONFIGS,
    button: restProps.button || DEFAULT_BUTTON_CONFIGS,
    alertSection: restProps.alertSection || DEFAULT_ALERT_SECTION_CONFIGS,
    switch: restProps.switch || DEFAULT_SWITCH_CONFIGS,
    box: restProps.box || DEFAULT_BOX_CONFIGS,
    inlineSelect: restProps.inlineSelect || DEFAULT_INLINE_SELECT_CONFIGS,
    stepper: restProps.stepper || DEFAULT_STEPPER_CONFIGS,
    tag: restProps.tag || DEFAULT_TAG_CONFIGS,
    chatbox: restProps.chatbox || DEFAULT_CHATBOX_CONFIGS,
    filledTab: restProps.filledTab || DEFAULT_FILLED_TAB_CONFIGS,
    accordion: restProps.accordion || DEFAULT_ACCORDION_CONFIGS,
    responsive: restProps.responsive || DEFAULT_RESPONSIVE_CONFIGS,
    tooltip: restProps.tooltip || DEFAULT_TOOLTIP_CONFIGS,
    otpInput: restProps.otpInput || DEFAULT_OTP_INPUT_CONFIGS,
    popover: restProps.popover || DEFAULT_POPOVER_CONFIGS,
    toast: restProps.toast || DEFAULT_TOAST_CONFIGS,
    modal: restProps.modal || DEFAULT_MODAL_CONFIGS,
    bottomSheet: restProps.bottomSheet || DEFAULT_BOTTOM_SHEET_CONFIGS,
    countdownTimer: restProps.countdownTimer || DEFAULT_COUNTDOWN_TIMER_CONFIGS,
    dropdown: restProps.dropdown || DEFAULT_DROPDOWN_CONFIGS,
    badge: restProps.badge || DEFAULT_BADGE_CONFIGS,
    progress: restProps.progress || DEFAULT_PROGRESS_CONFIGS,
    tabs: restProps.tabs || DEFAULT_TABS_CONFIGS,
    upload: restProps.upload || DEFAULT_UPLOAD_CONFIGS,
    multiUpload: restProps.multiUpload || DEFAULT_MULTI_UPLOAD_CONFIGS,
    pagination: restProps.pagination || DEFAULT_PAGINATION_CONFIGS,
    loadingIndicator: restProps.loadingIndicator || DEFAULT_LOADING_INDICATOR_CONFIGS,
    empty: restProps.empty || DEFAULT_EMPTY_CONFIGS,
    numericInput: restProps.numericInput || DEFAULT_NUMERIC_INPUT_CONFIGS,
    searchBar: restProps.searchBar || DEFAULT_SEARCH_BAR_CONFIGS,
  }), [restProps]);

  return (
    <ConfigContext.Provider value={contextValue}>
      {children}
    </ConfigContext.Provider>
  );
});

export const useConfigContext = () => useContext(ConfigContext);

export const useConfigTypography = () => {
  const { typography } = useContext(ConfigContext);
  return typography;
};

export const useConfigColors = () => {
  const { colors } = useContext(ConfigContext);
  return colors;
};

export const useConfigInput = () => {
  const { input } = useContext(ConfigContext);
  return input;
};

export const useConfigTextArea = () => {
  const { textArea } = useContext(ConfigContext);
  return textArea;
};

export const useConfigCheckBox = () => {
  const { checkbox } = useContext(ConfigContext);
  return checkbox;
};

export const useConfigRadio = () => {
  const { radio } = useContext(ConfigContext);
  return radio;
};

export const useConfigStatus = () => {
  const { status } = useContext(ConfigContext);
  return status;
};

export const useConfigSegmentTab = () => {
  const { segmentTab } = useContext(ConfigContext);
  return segmentTab;
};

export const useConfigUnderlineTab = () => {
  const { underlineTab } = useContext(ConfigContext);
  return underlineTab;
};

export const useConfigButton = () => {
  const { button } = useContext(ConfigContext);
  return button;
};

export const useConfigAlertSection = () => {
  const { alertSection } = useContext(ConfigContext);
  return alertSection;
};

export const useConfigSwitch = () => {
  const context = useContext(ConfigContext);
  return context.switch;
};

export const useConfigBox = () => {
  const { box } = useContext(ConfigContext);
  return box;
};

export const useConfigInlineSelect = () => {
  const { inlineSelect } = useContext(ConfigContext);
  return inlineSelect;
};

export const useConfigStepper = () => {
  const { stepper } = useContext(ConfigContext);
  return stepper;
};

export const useConfigTag = () => {
  const { tag } = useContext(ConfigContext);
  return tag;
};

export const useConfigChatBox = () => {
  const { chatbox } = useContext(ConfigContext);
  return chatbox;
};

export const useConfigFilledTab = () => {
  const { filledTab } = useContext(ConfigContext);
  return filledTab;
};

export const useConfigAccordion = () => {
  const { accordion } = useContext(ConfigContext);
  return accordion;
};

export const useConfigResponsive = () => {
  const { responsive } = useContext(ConfigContext);
  return responsive;
};

export const useConfigTooltip = () => {
  const { tooltip } = useContext(ConfigContext);
  return tooltip;
};

export const useConfigOTPInput = () => {
  const { otpInput } = useContext(ConfigContext);
  return otpInput;
};

export const useConfigPopover = () => {
  const { popover } = useContext(ConfigContext);
  return popover;
};

export const useConfigToast = () => {
  const { toast } = useContext(ConfigContext);
  return toast;
};

export const useConfigModal = () => {
  const { modal } = useContext(ConfigContext);
  return modal;
};

export const useConfigBottomSheet = () => {
  const { bottomSheet } = useContext(ConfigContext);
  return bottomSheet;
};

export const useConfigCountdownTimer = () => {
  const { countdownTimer } = useContext(ConfigContext);
  return countdownTimer;
};

export const useConfigDropdown = () => {
  const { dropdown } = useContext(ConfigContext);
  return dropdown;
};

export const useConfigBadge = () => {
  const { badge } = useContext(ConfigContext);
  return badge;
};

export const useConfigProgress = () => {
  const { progress } = useContext(ConfigContext);
  return progress;
};

export const useConfigTabs = () => {
  const { tabs } = useContext(ConfigContext);
  return tabs;
};

export const useConfigUpload = () => {
  const { upload } = useContext(ConfigContext);
  return upload;
};

export const useConfigPagination = () => {
  const { pagination } = useContext(ConfigContext);
  return pagination;
};

export const useConfigLoadingIndicator = () => {
  const { loadingIndicator } = useContext(ConfigContext);
  return loadingIndicator;
};

export const useConfigEmpty = () => {
  const { empty } = useContext(ConfigContext);
  return empty;
};

export const useConfigNumericInput = () => {
  const { numericInput } = useContext(ConfigContext);
  return numericInput;
};

export const useConfigSearchBar = () => {
  const { searchBar } = useContext(ConfigContext);
  return searchBar;
};

export const useConfigMultiUpload = () => {
  const { multiUpload } = useContext(ConfigContext);
  return multiUpload;
};
