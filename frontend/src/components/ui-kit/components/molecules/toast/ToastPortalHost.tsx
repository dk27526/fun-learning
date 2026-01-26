import React, { ReactNode } from "react";
import { PortalHost } from "@gorhom/portal";

export interface ToastPortalHostProps {
  children?: ReactNode;
}

const ToastPortalHost = (props: ToastPortalHostProps) => {
  return (
    <PortalHost {...props} name="ToastPortalHost" />
  );
};

export default ToastPortalHost;
