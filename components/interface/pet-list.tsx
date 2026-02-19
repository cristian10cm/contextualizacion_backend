import GetPetHook from "@/controllers/pets/get-pet";
import React from "react";
import Pet from "../common/pet";
import PetDialogForm from "../modales/pet-modal";

const PetList = ({ ownerId, typeId }: { ownerId: string; typeId: string }) => {
  const { loading, pets, getpet, selected, id,showModal } = GetPetHook(ownerId, typeId);
  return (
    <div className="w-full space-y-4 ">
      <PetDialogForm
        authorId={id as string}
        initialData={selected}
        onSuccess={getpet}
      />
      {!loading && (
        <div className="md:grid md:grid-cols-2 2xl:grid-cols-3 gap-2">
          {pets.map((index, key) => (
            <Pet mod={showModal} onSuccess={getpet} pet={index} key={key} />
          ))}
        </div>
      )}
      {pets.length === 0 && (
        <p className="text-white text-2xl text-center">
          Sin mascotas registradas
        </p>
      )}
    </div>
  );
};

export default PetList;
