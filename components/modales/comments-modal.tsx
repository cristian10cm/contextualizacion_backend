"use client";
import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import LikesCommentsHook from "@/controllers/Home/comments";
import Comment from "../common/comment";
import { Input } from "../ui/input";
import { Send } from "lucide-react";

const CommentsModal = ({
  id,
  isOpen,
  count,
  onClose,
  setCountComments,
}: {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  setCountComments: React.Dispatch<React.SetStateAction<number>>;
  count: number;
}) => {
  const { comments, loading, message, divRef, setMessage, newComment } =
    LikesCommentsHook(id, count, setCountComments);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="p-3 h-3/4  grid grid-rows-[10%_80%_10%] gap-0">
        <DialogHeader className=" justify-center ">
          <DialogTitle className="text-2xl ">Comentarios</DialogTitle>
        </DialogHeader>

        <div className="space-y-4  overflow-auto scroll-transparent">
          {comments.map((like) => (
            <Comment comment={like} key={like.id} />
          ))}
          <div ref={divRef} className=" p-5 mt-10"></div>
        </div>
        <div className="mt-4">
          <form
            action=""
            className="flex items-center gap-2 "
            onSubmit={newComment}
          >
            <Input
              name=""
              className="flex-1 "
              value={message}
              placeholder="Agregar comentario"
              id=""
              onChange={(e) => setMessage(e.target.value)}
            ></Input>
            {message?.length > 0 ? (
              <button type="submit" className="cursor-pointer">
                <Send></Send>
              </button>
            ) : (
              <Send className="text-gray-500"></Send>
            )}
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CommentsModal;
