import React, { ReactElement } from 'react';
import { SafeAreaView, View, ViewStyle } from 'react-native';
import useAppDimensions from '@/hooks/useAppDimensions';
import { useConfigColors } from './ui-kit';

interface Props {
  children?: ReactElement | ReactElement[];
  withSafeView?: boolean;
  style?: ViewStyle;
  withAuthen?: boolean;
}

const ScreenContainer = (props: Props) => {
  const { height } = useAppDimensions();
  const colors = useConfigColors();

  const Wrapper = props.withSafeView ? SafeAreaView : View;
  return (
    <Wrapper style={[{ height, backgroundColor: "white" }, props.style, { backgroundColor: colors.backgroundLight }]}>
      {props.children}
    </Wrapper>
  );
};

export default ScreenContainer;
