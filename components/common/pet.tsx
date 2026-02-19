'use client'
import { Tpet } from "@/models/pet";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import Link from "next/link";
import { DeletePublicationModal } from "../modales/delete-publication";
import { useState } from "react";
import { Trash } from "lucide-react";

const Pet = ({
  pet,
  mod,
  onSuccess,
}: {
  pet: Tpet;
  mod: boolean;
  onSuccess: () => void;
}) => {
  const [isOpen, setOpen] = useState<boolean>(false);
  return (
    <Card className="p-4 gap-2  ">
      <div className=" w-full h-56 overflow-hidden rounded-xl  shrink-0 ">
        <img
          className="w-full h-full object-cover "
          src={
            pet?.imgPet
              ? pet.imgPet
              : "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
          }
          alt={pet.name}
        />
      </div>
      <div className="flex flex-col space-y-3 justify-start h-full ">
        <h2 className="text-center font-semibold text-2xl ">{pet.name}</h2>
        <p className="text-pretty">{pet.description}</p>
        <div>
          <div className="flex gap-2 justify-between ">
            <p className="font-semibold">Tipo: </p> {pet.typePet.name}
          </div>
          <div className="flex gap-2 justify-between">
            <p className="font-semibold">Raza: </p> {pet.race.name}
          </div>
          <div className="flex gap-2  justify-between">
            <p className="font-semibold">Años: </p> {pet.age}
          </div>
          <div className="flex gap-2 justify-between"></div>
        </div>
        <div className="w-full flex-1  items-end flex gap-2">
          <Link href={`/pet/${pet.id}`} className="w-full">
            <Button className="w-full">Publicaciones</Button>
          </Link>
           {mod && (
            <Button className="mr-5" onClick={() => setOpen(true)}>
              <Trash></Trash>
            </Button>
          )}
          {mod && (
            <DeletePublicationModal
              config={{
                id: pet.id,
                domain: "pets",
              }}
              title={`Eliminar la mascota ${pet.name}`}
              open={isOpen}
              description="¿Estás seguro de eliminar la mascota?"
              onOpenChange={() => setOpen(false)}
              onConfirm={onSuccess}
            />
          )}
        </div>
      </div>
    </Card>
  );
};

export default Pet;
