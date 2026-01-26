import React, { ReactElement, useEffect } from "react";
import { SwipeableProps,  } from "react-native-gesture-handler/Swipeable";
import { GestureHandlerRootView, Swipeable } from "react-native-gesture-handler";
import { Alert, View, Text, Pressable } from "react-native";
import { isAndroid } from "ui-kit/utils";

interface SwipeableRowProps extends SwipeableProps {
  testID?: string;
  children?: ReactElement;
}

const Wrapper = isAndroid ? GestureHandlerRootView : View;

const SwipeableRow = ({
  testID,
  children,
  renderLeftActions,
  renderRightActions,
  ...props
}: SwipeableRowProps) => {
  return (
    <Wrapper
      testID={testID}
    >
      <Pressable>
        <Swipeable
          renderLeftActions={renderLeftActions}
          renderRightActions={renderRightActions}
          {...props}
        >
          {children}
        </Swipeable>
      </Pressable>
    </Wrapper>
  );
};

SwipeableRow.displayName = "SwipeableRow";

export default SwipeableRow;
