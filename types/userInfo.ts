export interface Tuser {
  name: string;
  id: string;
  email: string;
  rol: "person" | "company";
  description: string;
  country: string;
  city: string;
  photo: string;
  password?:string
}
