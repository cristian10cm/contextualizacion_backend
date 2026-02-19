"use client";
import React from "react";
import { Heart, MessageCircle } from "lucide-react";
import LikesCommentsModal from "@/controllers/Home/like_commets_modal";
import LikesModal from "../modales/likes-modal";
import CommentsModal from "../modales/comments-modal";
const FooterPublication = ({
  idPublication,
  comments,
  like,
  userId,
}: {
  idPublication: string;
  comments: number;
  like: number;
  userId: string;
}) => {
  const {
    openComments,
    openLikes,
    isLiked,
    countLikes,
    countComments,
    setLikes,
    setCountCommmets,
    setOpenComments,
    reaction,
  } = LikesCommentsModal(idPublication, like, comments);
  return (
    <>
      <div className="flex gap-5 p-4">
        <div className="flex items-center gap-2 ">
          <button
            className="flex gap-2 hover:scale-110 cursor-pointer"
            onClick={() => reaction()}
          >
            <Heart
              fill={isLiked.status ? "red" : "transparent"}
              color={isLiked.status ? "red" : "black"}
            />
          </button>
          <a
            className="hover:text-gray-400 cursor-pointer"
            onClick={() => setLikes(true)}
          >
            {countLikes}
          </a>
        </div>
        <button
          className="flex gap-2 hover:invert-50  cursor-pointer"
          onClick={() => setOpenComments(true)}
        >
          <MessageCircle />
          <a className="hover:text-gray-400 cursor-pointer">{countComments}</a>
        </button>
      </div>
      {openLikes && (
        <LikesModal
          isOpen={openLikes}
          onClose={() => setLikes(false)}
          id={idPublication}
        />
      )}
      {openComments && (
        <CommentsModal
          setCountComments={setCountCommmets}
          count={countComments}
          isOpen={openComments}
          onClose={() => setOpenComments(false)}
          id={idPublication}
        />
      )}
    </>
  );
};

export default FooterPublication;
