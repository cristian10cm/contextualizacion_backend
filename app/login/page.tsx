'use client'
import Login from "@/components/layout/login";
import Auth from "@/controllers/auth";

const page = () => {
  const { loadSesion } = Auth();
  return <Login></Login>;
};

export default page;
