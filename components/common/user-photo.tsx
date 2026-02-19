import { cn } from "@/lib/utils";
import { TuserLink } from "@/models/home/publications";
import Link from "next/link";
import React from "react";

const UserPhoto = ({
  user,
  className,
}: {
  user: TuserLink;
  className?: string;
}) => {
  return (
    <Link
      href={`/user/${user.id}/`}
      className={cn("rounded-full overflow-hidden ", className)}
    >
      <img
        src={
          user.photo
            ? user.photo
            : "https://i.pinimg.com/474x/6c/55/d4/6c55d49dd6839b5b79e84a1aa6d2260d.jpg"
        }
        alt={user.name}
        className="object-cover w-full h-full"
      />
    </Link>
  );
};

export default UserPhoto;
