import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import Cookies from "js-cookie";
const ButtonSideBar = ({
  name,
  link,
  children,
  adClass,
}: {
  name: string;
  link: string;
  children: ReactNode;
  adClass?: string;
}) => {
  const logOut = () => {
    if (link == "/login") {
      (Cookies.remove("id"), Cookies.remove("token"));
    }
  };
  return (
    <Link href={link}>
      <button
        onClick={() => logOut()}
        className={cn(
          "hover:bg-gray-200 flex w-full gap-1 md:gap-2 cursor-pointer hover:text-black text-white p-2 rounded-sm",
          adClass,
        )}
      >
        {children}
        <p className=" hidden md:block">{name}</p>
      </button>
    </Link>
  );
};

export default ButtonSideBar;
