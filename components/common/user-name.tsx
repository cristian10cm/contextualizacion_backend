"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
const UserName = ({
  link,
  nameUser,
  ClassName,
}: {
  link: string;
  nameUser: string;
  ClassName?: string;
}) => {
  return (
    <Link href={`/user/${link}/`}>
      <p className={cn("font-semibold", ClassName)}>{nameUser}</p>
    </Link>
  );
};

export default UserName;
