export type Tpet = {
  id: string;
  name: string;
  age: number;
  ownerId: string;
  typeId: string;
  raceId: string;
  createdAt: string;
  imgPet: string;
  race: {
    name: string;
    id: string;
  };
  typePet: {
    name: string;
    id: string;
  };
  description: string;
  owner: {
    name: string;
    id: string;
  };
};
