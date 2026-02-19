import { Tcomments } from "@/models/home/comments";
import { formatDateShort } from "@/utils/format-date-short";
import React from "react";
import UserName from "./user-name";
import UserPhoto from "./user-photo";

const Comment = ({ comment }: { comment: Tcomments }) => {
  return (
    <div className="flex flex-col gap-2 w-full ">
      <div className="flex  gap-2 w-full">
        <UserPhoto className="w-12 h-12" user={comment.user} />
        <div className="space-y-1">
          <div className="bg-white p-2 rounded-xl ">
            <UserName link={comment.user.id} nameUser={comment.user.name} />
            <p>{comment.content}</p>
          </div>
          <div className=" ">
            <p className="text-sm text-gray-800">
              {formatDateShort(comment.createdAt)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Comment;
