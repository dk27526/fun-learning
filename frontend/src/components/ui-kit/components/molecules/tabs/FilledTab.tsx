import React from "react";
import {
  StyleSheet,
  View,
  ViewProps,
} from "react-native";

import Button from "ui-kit/components/atoms/Button";
import Space from "ui-kit/components/atoms/Space";
import { useConfigFilledTab } from "ui-kit/components/provider";

interface TabItemType {
  name: string;
  testID?: string,
}

export interface FilledTabProps extends Omit<ViewProps, "style"> {
  testID?: string;
  tabs: Array<TabItemType>;
  size?: "small" | "medium" | "large";
  currentTabIndex: number;
  onChangeTab?: (tabIndex: number) => void;
}


const FilledTab = ({
  testID,
  tabs = [],
  size,
  currentTabIndex,
  onChangeTab
}: FilledTabProps) => {
  const configs = useConfigFilledTab();

  return (
    <View style={styles.container} testID={testID}>
      {tabs.map((tab, index) => (
        <>
          <Button
            testID={tab.testID}
            key={index}
            size={size}
            onPress={() => onChangeTab?.(index)}
            type="light"
            title={tab.name}
            titleProps={{
              color: currentTabIndex === index ? configs.activeTextColor : configs.inactiveTextColor,
              bold: true
            }}
            borderColor={currentTabIndex === index ? configs.activeTabBorderColor : configs.inactiveTabBorderColor}
            backgroundColor={currentTabIndex === index ? configs.activeTabBackgroundColor : configs.inactiveTabBackgroundColor}
          />
          {index < tabs.length - 1 && (
            <Space size={configs.spaceSize} horizontal />
          )}
        </>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  }
});

FilledTab.displayName = "FilledTab";

export default FilledTab;
