"use client";

import { PublicationFormData } from "@/hooks/Home/usePublicationForm";
import GetBreedsHook from "@/hooks/pets/get-breeds";
import GetPetHook from "@/hooks/pets/get-pet";
import { PetFormData } from "@/hooks/pets/usePetForm";
import { UseFormRegister } from "react-hook-form";

const SelectRaza = ({
  register,
}: {
  register: UseFormRegister<PetFormData>;
}) => {
  const { breeds, loading } = GetBreedsHook();
  return (
    <div>
      <select
        {...register("raceId", { required: false })}
        className="w-full px-3 py-2 border border-gray-300 rounded-md"
      >
        <option value="">Selecciona una mascota</option>
        {!loading &&
          breeds?.map((pet) => (
            <option key={pet.id} value={pet.id}>
              {pet.name}
            </option>
          ))}
      </select>
    </div>
  );
};

export default SelectRaza;
