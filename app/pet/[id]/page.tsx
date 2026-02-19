"use client";
import PetProfile from "@/components/common/pet-profile";
import PublicationSimple from "@/components/common/publication-simple";
import { Button } from "@/components/ui/button";
import PublicationsPets from "@/controllers/Home/get-publications-pet";
import { useParams } from "next/navigation";

const Page = () => {
  const params = useParams();
  const { id } = params;
  const { publicationsList, loading,getPublications } = PublicationsPets(id as string);
  return (
    <div className="flex flex-col items-center space-y-4 p-4">
      <PetProfile petId={id as string}></PetProfile>
      <div className="space-y-4">
      <Button variant={"secondary"}>Publicaciones</Button>
        {publicationsList.map((x, key) => (
          <PublicationSimple mod={false} onSuccess={getPublications} pb={x} key={key} />
        ))}
      </div>
    </div>
  );
};

export default Page;
