import React from "react";
import { Button } from "../ui/button";
import { Edit, Loader, Plus } from "lucide-react";
import GetInfoUser from "@/controllers/user/get-info-user";

const ProfileUser = ({ userId }: { userId: string }) => {
  const { loading, user, verifyId, setUser } = GetInfoUser(userId);
  return (
    <div className="flex  space-x-4 w-full ">
      <div className=" w-32 h-32 overflow-hidden rounded-full  shrink-0">
        <img
          className="w-full h-full object-cover "
          src={
            user?.photo
              ? user.photo
              : "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
          }
          alt={user?.name}
        />
      </div>
      {!loading ? (
        <div className="space-y-2 w-full">
          <h2 className="text-white font-semibold text-3xl">{user?.name}</h2>
          {verifyId !== user?.id ? (
            <div className="flex justify-between">
              <Button>
                <Plus></Plus>
                Seguir
              </Button>
            </div>
          ):(
             <div className="flex justify-between">
               <Button>
                <Edit></Edit>
                Editar
              </Button>
             </div>

          )}
          <div className="space-x-4">
            <a href="" className="text-white">
              Seguidores 5
            </a>
            <a href="" className="text-white">
              Seguidos 5
            </a>
          </div>
          <div className="text-white">
            <p>
              {user?.city}, {user?.country}
            </p>
            <p>{user?.description}</p>
          </div>
        </div>
      ) : (
        <div>
          <h2 className="text-white font-semibold text-3xl">Cargando..</h2>
        </div>
      )}
    </div>
  );
};

export default ProfileUser;
