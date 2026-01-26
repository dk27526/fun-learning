import { useNavigation, useRoute } from '@react-navigation/native';

export const reset = (navigation: any, screenName: string) => {
  navigation.reset({ index: 0, routes: [{ name: screenName }] });
};

export const goBackOrTo = (navigation: any, screenName: string, params?: any) => {
  const state = navigation.getState();
  if (state.index === 0) {
    navigation.navigate(screenName, params)
  } else {
    navigation.goBack()
  }
};

export const useNavFunc = () => {
  const navigation = useNavigation();
  const route = useRoute();
  return {
    route,
    navigation,
    //@ts-ignore
    navigate: (screenName: string, params?: any) => navigation.navigate(screenName, params),
    reset: (screenName: string) => reset(navigation, screenName),
    goBackOrTo: (screenName: string, params?: any) => goBackOrTo(navigation, screenName, params),
  };
};
