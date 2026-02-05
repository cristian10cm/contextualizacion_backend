export type Tlikes = {
  id: string;
  userId: string;
  publicationId: string;
  createdA: string;
  Isliked: boolean;
  user: {
    id: string; 
    name: string;
    photo: string | "";
  };
};
