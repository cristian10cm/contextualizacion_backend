import { Tlikes } from "@/models/home/likes";
import { Plus } from "lucide-react";
import { Button } from "../ui/button";
import UserName from "./user-name";
import UserPhoto from "./user-photo";

const Like = ({ like }: { like: Tlikes }) => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex gap-2 w-full items-center">
        <div className="w-12 h-12 rounded-full overflow-hidden ">
          <UserPhoto className="w-12 h-12" user={like.user} />
        </div>
        <div>
          <UserName link={like.user.id} nameUser={like.user.name} />
        </div>
      </div>
      <Button>
        <Plus /> Seguir
      </Button>
    </div>
  );
};

export default Like;
