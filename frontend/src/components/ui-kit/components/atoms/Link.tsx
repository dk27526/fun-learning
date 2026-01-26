import React, { useCallback, useMemo } from "react";
import { StyleSheet, TouchableOpacity, ViewStyle, GestureResponderEvent, Linking } from "react-native";

import RText, { RTextProps } from "./RText";
import { useHover } from "../../hooks";
import Icon from "./Icon";
import { useConfigTypography } from "../provider";
import { isWeb } from "../../utils";

import RView from "./RView";
import Space from "./Space";

export interface LinkProps extends RTextProps {
  linkStyle?: ViewStyle;
  underline?: boolean;
  disabled?: boolean;
  onPress?: (e: GestureResponderEvent) => void;
  showArrow?: boolean;
  arrowSize?: number;
  href?: string;
  hoverUnderline?: boolean
  target?: string;
}

const hitSlop = { top: 4, bottom: 4, left: 4, right: 4 };

const Link = ({
  linkStyle: propLinkStyle,
  underline,
  hoverUnderline = true,
  disabled,
  onPress,
  style,
  showArrow = true,
  arrowSize,
  ...props
}: LinkProps) => {
  const { color = "contentPrimary", type, href, target } = props;

  delete props.href;
  delete props.target;

  const [hoverProps = {}, isHovered] = useHover();
  const configs = useConfigTypography();
  const iconSize = arrowSize || configs?.variants?.[type || "l3"].fontSize;

  const textStyle = useMemo(() => {
    return {
      ...style,
      ...(((isHovered && hoverUnderline) || underline) ? styles.underline : {}),
    };
  }, [isHovered, hoverUnderline, style, underline]);

  const onLinkPress = useCallback(async (e: GestureResponderEvent) => {
    if(!isWeb && !!href && !disabled) {
      const supported = await Linking.canOpenURL(href);

      if (supported) {
        await Linking.openURL(href);
      } else {
        console.log(`Don't know how to open this URL: ${href}`);
      }
    }

    if (onPress && !disabled) onPress(e);
  }, [disabled, onPress, href]);


  const textComponent = useMemo(() => {
    if(!!href && !disabled && isWeb) {
      return <RText {...props} href={href} style={textStyle} role="link" hrefAttrs={{ target  }} />;
    }

    return <RText {...props} style={textStyle} />;
  }, [disabled, href, props, target, textStyle]);

  

  return (
    <TouchableOpacity
      onPress={onLinkPress}
      hitSlop={hitSlop}
      style={[propLinkStyle, (disabled ? styles.disabled : {})]}
    >
      <RView  {...hoverProps} flexDirection="row" alignItems="center">
        {textComponent}
        {!!showArrow && (
          <>
            <Space horizontal size="2x"/>
            <Icon
              name="chevron-right"
              size={iconSize}
              color={color}
            />
          </>
        )}
      </RView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  underline: {
    textDecorationLine: "underline"
  },
  disabled: {
    opacity: 0.3
  },
});

export default Link;
