import { TPetList } from "@/models/home/publications";
import Link from "next/link";
import React from "react";

const PetLabel = ({ pet }: { pet: TPetList }) => {
  return (
    <Link href={`/pet/${pet.pet.id}`} className="p-0 ">
      <button className="px-3 border rounded-sm cursor-pointer border-gray-500 text-gray-500 text-sm">
        {pet.pet.name}
      </button>
    </Link>
  );
};

export default PetLabel;
