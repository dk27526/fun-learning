import { useConfigResponsive } from "../components";
import { BreakpointName } from "../configs";
import useAppDimensions from "@/hooks/useAppDimensions";

const useScreen = (screenSize: BreakpointName) => {
  const { breakpoints } = useConfigResponsive();
  const { width } = useAppDimensions();
  return width >= breakpoints[screenSize];
};

const useSmScreen = () => useScreen("sm");
const useMdScreen = () => useScreen("md");
const useLgScreen = () => useScreen("lg");
const useXlScreen = () => useScreen("xl");

export {
  useSmScreen,
  useMdScreen,
  useLgScreen,
  useXlScreen,
};
