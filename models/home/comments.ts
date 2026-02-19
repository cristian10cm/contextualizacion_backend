export type Tcomments = {
  id: string;
  content: string;
  userId: string;
  publicationId: string;
  createdAt: string;
  user: {
    name: string;
    photo: string;
    id: string;
  };
};
