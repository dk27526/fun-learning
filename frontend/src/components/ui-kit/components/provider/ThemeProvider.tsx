import React, { ReactNode, useContext, useMemo } from "react";
import { useRefState } from "../../hooks/useRefState";
import { PortalProvider } from "@gorhom/portal";

type Mode = "dark" | "light";
interface ThemeContextProps {
  getIsModalShowing?: () => boolean;
  setModalShowing?: (val: boolean) => void;
  getIsClosingModal?: () => boolean;
  setIsClosingModal?: (val: boolean) => void;
}

export const ThemeContext = React.createContext<ThemeContextProps>({});

type ThemProviderProps = {
  children: ReactNode;
  defaultTheme?: Mode;
};

export const ThemeProvider = (props: ThemProviderProps) => {
  const { children } = props;


  const [isModalShowing, getIsModalShowing, setModalShowing] = useRefState(false);
  const [isClosingModal, getIsClosingModal, setIsClosingModal] = useRefState(false);

  const contextValue = useMemo(() => ({
    setModalShowing,
    getIsModalShowing,
    getIsClosingModal, 
    setIsClosingModal,
  }), []);

  return (
    <ThemeContext.Provider value={contextValue}>
      <PortalProvider>
        {children}
      </PortalProvider>
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const values: ThemeContextProps = useContext(ThemeContext);
  return values;
};

const DELAY_RETRY_TIME = 100; // ms
const MAX_RETRY = 50; // total = 5s

export const useModalContext = () => {
  const { getIsModalShowing, setModalShowing, getIsClosingModal, setIsClosingModal } = useContext(ThemeContext);

  const preventMultiModal = (cb: any, data: any, countRetry?: number) => {
    if (!cb) return;
    if (!getIsModalShowing || !getIsModalShowing()) return cb(data);

    const currentRetryTime = (countRetry || 0) + 1;
    if (currentRetryTime > MAX_RETRY) return;
    setTimeout(() => {
      preventMultiModal(cb, data, currentRetryTime);
    }, DELAY_RETRY_TIME);
  };

  return { getIsModalShowing, setModalShowing, preventMultiModal, getIsClosingModal, setIsClosingModal };
};
