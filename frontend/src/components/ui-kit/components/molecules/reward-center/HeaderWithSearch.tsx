import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import {
  RText,
  RTextProps,
  Input,
  InputProps,
  Button,
  ButtonProps
} from "ui-kit/components/atoms";
import { useMdScreen } from "ui-kit/hooks/useScreen";
import { SegmentTab, SegmentTabProps } from "../tabs";

const defaultTab = [{ name: "Valid" }, { name: "Expired" }];

export interface HeaderWithSearchProps {
  title?: string;
  titleProps?: RTextProps;
  tabProps?: SegmentTabProps;
  inputProps?: InputProps;
  style?: ViewStyle;
  buttonProps?: ButtonProps;
  hideButton?: boolean;
}

const HeaderWithSearch = (props: HeaderWithSearchProps) => {
  const { title, titleProps, tabProps, inputProps, style = {}, buttonProps, hideButton, ...restProps } = props;

  const isMdScreen = useMdScreen();

  const customStyle: any = React.useMemo(() => {
    if (isMdScreen) {
      return {
        contentBox: {
          flexDirection: "row",
          alignItems: "flex-end",
          justifyContent: "space-between",
        },
        left: {},
        title: {
          marginBottom: 16,
        },
        searchBox: {},
        boxInput: {},
        searchInput: {
          width: 320,
        },
      };
    }
    return {
      contentBox: {},
      left: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      },
      title: {},
      searchBox: {
        width: "100%",
        marginTop: 16,
      },
      boxInput: {
        flexGrow: 1,
      },
      searchInput: {},
    };
  }, [isMdScreen]);

  return (
    <View style={[styles.container, style]} {...restProps}>
      <View style={customStyle.contentBox}>
        <View style={customStyle.left}>
          <RText
            type={!isMdScreen ? "h6" : "h3"}
            style={[styles.title, customStyle.title]}
            {...titleProps}
          >
            {title}
          </RText>
          <SegmentTab
            initTabIndex={tabProps?.initTabIndex || 0}
            onChangeTab={tabProps?.onChangeTab}
            size={!isMdScreen ? "small" : "medium"}
            tabs={tabProps?.tabs || defaultTab}
            {...tabProps}
          />
        </View>
        <View style={[{ flexDirection: "row" }, customStyle.searchBox]}>
          <View style={customStyle.boxInput}>
            <Input
              onChangeText={inputProps?.onChangeText}
              inputStyle={[styles.inputSearch, customStyle.searchInput]}
              {...inputProps}
            />
          </View>
          {buttonProps?.title && !hideButton &&
            <Button
              style={styles.applyButton}
              title={buttonProps?.title}
              {...buttonProps}
            />
          }
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  title: {
    alignSelf: "center",
  },
  inputSearch: {
    flexGrow: 1,
  },
  applyButton: {
    marginLeft: 8
  },
});

export default HeaderWithSearch;
