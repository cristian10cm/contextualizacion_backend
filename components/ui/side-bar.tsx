"use client";
import { options } from "@/utils/nav-optios";
import ButtonSideBar from "./button-side-bar";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";

const SideBar = () => {
  const url = usePathname();
  const showSidebar = url.includes("login") || url.includes("register");

  if (showSidebar) return null;

  return (
    <nav className="p-4 bottom-0  w-full justify-center flex  lg:flex-col lg:justify-start gap-5 lg:h-screen lg:w-2xs fixed lg:bg-transparent bg-black">
      {options.map((index, key) => {
        const Icon = index?.icon;
        return (
          <ButtonSideBar
            name={index?.text}
            link={index?.link as string}
            key={key}
          >
            <Icon />
          </ButtonSideBar>
        );
      })}
      <ButtonSideBar name={"Salir"} link={"/login"} adClass="justify-self-end">
        <LogOut></LogOut>
      </ButtonSideBar>
    </nav>
  );
};

export default SideBar;
