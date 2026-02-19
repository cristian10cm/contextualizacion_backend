"use client";
import GetPetId from "@/controllers/pets/get-pet-id";
import Link from "next/link";

const PetProfile = ({ petId }: { petId: string }) => {
  const { loading, pet } = GetPetId(petId);
  return (
    <div className="flex  space-x-4 w-full ">
      <div className=" w-32 h-32 overflow-hidden rounded-full  shrink-0">
        <img
          className="w-full h-full object-cover "
          src={
            pet?.imgPet
              ? pet.imgPet
              : "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
          }
          alt={pet?.name}
        />
      </div>
      {!loading ? (
        <div className="space-y-2 w-full text-white">
          <div className="flex gap-5 items-center">
            <h2 className="text-white font-semibold text-3xl">{pet?.name}</h2>
            <Link href={""}>
              <button className="px-3 border rounded-sm cursor-pointer border-white text-white text-sm">
                {pet?.race.name}
              </button>
            </Link>
          </div>
          <div className="space-x-4">
            <p className="text-white">{`${pet?.age} años`}</p>
            <Link href={`/user/${pet?.owner.id}`}>
              Dueño: {`${pet?.owner.name}`}
            </Link>
          </div>
          <div className="text-white">
            <p>{/* {pet?.}, {user?.country} */}</p>
            <p>{pet?.description}</p>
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

export default PetProfile;
