import React, { useMemo, createContext, useContext } from "react";
import { Role, Text, TextProps, TextStyle } from "react-native";
import { useConfigColors, useConfigTypography } from "../provider/ConfigProvider";
import { TYPO_VARIANTS } from "../../configs/Typography";
import { ColorNameType, TypoVariantName } from "../../configs/types";
import { getHexColor } from "../../configs";
import { isAndroid } from "../../utils";

export type LabelObjType = typeof TYPO_VARIANTS;
export type LabelType = keyof LabelObjType;
type Heading = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";

const HEADING_TAGS = ["h1", "h2", "h3", "h4", "h5", "h6", "p"];

interface RTextContextProps {
  parentColor?: ColorNameType;
  parentType?: TypoVariantName;
  parentFontWeight?: "regular" | "medium" | "semibold" | "bold";
  parentTransform?: "none" | "capitalize" | "uppercase" | "lowercase";
  parentFontFamily?: string;
  parentItalic?: boolean;
  parentUnderline?: boolean;
}

const RTextContext = createContext<RTextContextProps>({});

export interface RTextProps extends Omit<TextProps, "style"> {
  children?: any,
  fontWeight?: "regular" | "medium" | "semibold" | "bold";
  color?: ColorNameType;
  hoverColor?: ColorNameType;
  type?: TypoVariantName;
  align?: "auto" | "left" | "right" | "center" | "justify";
  transform?: "none" | "capitalize" | "uppercase" | "lowercase";
  fontFamily?: string;
  italic?: boolean;
  underline?: boolean;
  opacity?: "low" | "high";
  headingTag?: Heading;
  trimAndroidPadding?: boolean;
  [key: string]: any;
  testID?: string
}

const TextComp = (props: RTextProps) => {
  const inheritedProps = useContext(RTextContext);
  const {
    fontWeight = inheritedProps?.parentFontWeight || "regular",
    color = inheritedProps?.parentColor,
    transform = inheritedProps?.parentTransform,
    fontFamily = inheritedProps?.parentFontFamily,
    italic = inheritedProps?.parentItalic,
    underline = inheritedProps?.parentUnderline,
    type: typeProp = inheritedProps?.parentType,
    style,
    children,
    align,
    opacity,
    headingTag,
    trimAndroidPadding,
    testID,
    ...reactNativeProps
  } = props;
  const typography = useConfigTypography();
  const colors = useConfigColors();

  const _fontFamily = useMemo(() => {
    // prefer an explicit fontFamily prop, then fall back to base family
    return fontFamily || typography?.fontFamily;
  }, [fontFamily, typography]);

  const tempColorByName = color && !!colors?.[color] ? colors[color] : color;
  let propsStyle: TextStyle = {
    color: tempColorByName || getHexColor(colors, typography?.defaultColor),
    textAlign: align,
    textTransform: transform,
    fontFamily: _fontFamily,
    fontStyle: italic ? "italic" : undefined,
    textDecorationLine: underline ? "underline" : undefined,
    opacity: opacity ? typography?.opacityVariants?.[opacity] : 1,
  };

  const type = typeProp || typography?.defaultType || "l3";
  if (type) {
    const styleConfig = typography?.variants?.[type] || typography?.variants?.l3;

    propsStyle = Object.assign(propsStyle, {
      fontSize: styleConfig?.fontSize,
      lineHeight: trimAndroidPadding && isAndroid ? styleConfig?.lineHeightAndroid : styleConfig?.lineHeight,
    });
    if (!typography?.disableFontWeightProps) {
      propsStyle.fontWeight = typography?.fontWeights?.[fontWeight] as any;
    }
  }

  const headingProps = useMemo(() => {
    if (headingTag && HEADING_TAGS.includes(headingTag)) {
      if (headingTag === "p") {
        return {
          role: "paragraph" as Role,
        };
      }
      const level = headingTag.replace("h", "");
      return {
        role: "heading" as Role,
        "aria-level": level,
      };
    }

    if (!type || !HEADING_TAGS.includes(type)) return null;

    const level = type.replace("h", "");

    return {
      role: "heading" as Role,
      "aria-level": level,
    };
  }, [type, headingTag]);

  const contextValue = useMemo<RTextContextProps>(() => ({
    parentColor: color,
    parentType: type,
    parentFontWeight: fontWeight,
    parentTransform: transform,
    parentFontFamily: fontFamily,
    parentItalic: italic,
    parentUnderline: underline,
  }), [
    color, type, fontWeight, transform,
    italic, underline, fontFamily,
  ]);

  return (
    <RTextContext.Provider value={contextValue}>
      <Text
        testID={testID}
        style={[propsStyle, style]}
        {...reactNativeProps}
        {...headingProps}
      >
        {children}
      </Text>
    </RTextContext.Provider>
  );
};

TextComp.displayName = "TextComp";

export default TextComp;
