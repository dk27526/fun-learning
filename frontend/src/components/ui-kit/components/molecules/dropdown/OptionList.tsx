import React, { ReactElement, forwardRef } from "react";
import { StyleSheet, View, ScrollView } from "react-native";
import cls from "classnames";
import { BottomSheet } from "../bottom-sheet";
import Popover from "./Popover";
import type { Option, DropdownSize, OptionValue } from "./Dropdown";
import OptionItem from "./OptionItem";
import { isNativeApp } from "../../../utils";
import { useConfigColors } from "../../provider";

interface OptionListProps {
  options: Option[];
  onClose?: () => void;
  onOpen?: () => void;
  onSelect?: (value: OptionValue) => void;
  value?: OptionValue;
  testID?: string;
  size: DropdownSize;
  maxHeight?: number;
  bottomSheetTitle?: string;
  bottomSheetTitleAlign?: "left" | "center";
  header?: ReactElement;
  isModalOnWeb?: boolean;
  shouldPreventMultiModal?: boolean;
  forceModal?: boolean;
  modalWidth?: number;
}

const OptionList = ({
  testID,
  options,
  value,
  size,
  onSelect,
  header,
}: OptionListProps) => {
  const colors = useConfigColors();
  return (
    <View
      testID={cls("dropdown-menu", testID)}
      style={[styles.optionList, { backgroundColor: colors.backgroundLight2 }]}
    >
      {header}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainerStyle}>
        {options.map((option, index) => (
          <OptionItem
            {...option}
            key={`dropdown_opt_${index}`}
            isSelected={option.value === value}
            onSelect={onSelect}
            size={size}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const Wrapper = forwardRef((props: OptionListProps, ref) => {
  const { maxHeight = 300, bottomSheetTitle, bottomSheetTitleAlign, shouldPreventMultiModal, isModalOnWeb = true, forceModal = false, modalWidth } = props;

  return isNativeApp || forceModal ? (
    <BottomSheet
      ref={ref}
      onClose={props.onClose}
      onOpen={props.onOpen}
      height={maxHeight}
      width={modalWidth}
      title={bottomSheetTitle}
      titleAlign={bottomSheetTitleAlign}
      isModalOnWeb={isModalOnWeb}
      shouldPreventMultiModal={shouldPreventMultiModal}
    >
      <OptionList {...props} />
    </BottomSheet>
  ) : (
    <Popover
      ref={ref}
      onClose={props.onClose}
      maxHeight={maxHeight}
      borderRadius="2x"
      onOpen={props.onOpen}
    >
      <OptionList {...props} />
    </Popover>
  );
});

const styles = StyleSheet.create({
  bottomSheet: {
    padding: 0
  },
  optionList: {
    flex: 1,
  },
  divider: {
    height: 1,
  },
  scrollView: {
    flex: 1
  },
  contentContainerStyle: {
    paddingTop: 12,
    paddingBottom: 6,
  },
  optionItem: {
    height: 40,
    marginBottom: 4,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    justifyContent: "space-between"
  },
});

export default Wrapper;
