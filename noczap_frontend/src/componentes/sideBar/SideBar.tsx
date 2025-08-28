import { Dialog } from "@radix-ui/themes";
import { ButttonMenu } from "../button/ButtonMenu";
import React, { useEffect, useState } from "react";
import { config } from "../../config/env";
import { SideContent } from "./SideContent";

const mobileWidth = config.mobileWidth || 768;

export const SideBar: React.FC = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < mobileWidth);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < mobileWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return isMobile ? (
    <Dialog.Root>
      <Dialog.Trigger>
        <ButttonMenu />
      </Dialog.Trigger>
      <Dialog.Content>
        <SideContent /> 
      </Dialog.Content>
    </Dialog.Root>
  ) : (
    <div className="sidebar-desktop">
      <SideContent /> 
    </div>
  );
};
