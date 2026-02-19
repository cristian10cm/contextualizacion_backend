"use client";
import PetList from "@/components/interface/pet-list";
import ProfileUser from "@/components/interface/profile-user";
import Publications from "@/components/interface/publication";
import { Button } from "@/components/ui/button";
import UserInfoHook from "@/controllers/user/user";

const page = () => {
  const { id, tab, setTab } = UserInfoHook();
  return (
    <div className="flex flex-col items-center space-y-4 p-4">
      <ProfileUser userId={id as string}></ProfileUser>
      <div className="w-full space-x-2">
        <Button variant={"secondary"} onClick={() => setTab("publications")}>
          Publicaciones
        </Button>
        <Button variant={"secondary"} onClick={() => setTab("pets")}>
          Mascotas
        </Button>
      </div>
      {tab === "publications" ? (
        <Publications userId={id as string} />
      ) : (
        <PetList typeId="" ownerId={id as string} />
      )}
    </div>
  );
};

export default page;
