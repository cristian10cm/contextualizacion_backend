"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import Like from "../common/like";
import LikesHook from "@/controllers/Home/likes";

const LikesModal = ({
  id,
  isOpen,
  onClose,
}: {
  id: string;
  isOpen: boolean;
  onClose: () => void;
}) => {
  const { likes, loading } = LikesHook(id);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Me gusta</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {likes.filter(x=>x.Isliked === true).map((like) => (
            <Like like={like} key={like.id} />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LikesModal;
