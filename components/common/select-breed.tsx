"use client";

import { PublicationFormData } from "@/controllers/Home/usePublicationForm";
import GetPetHook from "@/controllers/pets/get-pet";
import { UseFormRegister } from "react-hook-form";

const SelectBreed = ({
  id,
  register,
}: {
  id: string;
  register: UseFormRegister<PublicationFormData>;
}) => {
  const { pets, loading } = GetPetHook(id);
  return (
    <div>
      <select
        {...register("petId", { required: "Selecciona una mascota" })}
        className="w-full px-3 py-2 border border-gray-300 rounded-md"
      >
        <option value="">Selecciona una mascota</option>
        {!loading &&
          pets?.map((pet) => (
            <option key={pet.id} value={pet.id}>
              {pet.name}
            </option>
          ))}
          
      </select>
      
    </div>
  );
};

export default SelectBreed;
