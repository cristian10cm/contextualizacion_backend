"use client";

import { PublicationFormData } from "@/controllers/Home/usePublicationForm";
import GetBreedsHook from "@/controllers/pets/get-breeds";
import GetPetHook from "@/controllers/pets/get-pet";
import { PetFormData } from "@/controllers/pets/usePetForm";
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
