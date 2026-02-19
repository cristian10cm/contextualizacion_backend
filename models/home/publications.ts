export type TcountPublication = {
  likes: number;
  comments: number;
};
export type TPetList = {
  pet: { name: string; id: string };
};
export type TPetPublications = {
  id: string;
  publicationId: string;
  petId: string;
  createdAt: string;
};
export type Tpublication = {
  description: string;
  id: string;
  authorId: string;
  img?: string;
  createdAt: string;
  user: {
    photo: string;
  };
  author: {
    name: string;
    id: string;
    photo: string;
  };
  _count: TcountPublication;
  likes: {
    Isliked: true;
  };
  pets: TPetList[];
};
export type TuserLink = {
  name: string;
  id: string;
  photo: string;
};
