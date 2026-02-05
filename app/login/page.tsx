'use client'
import Login from "@/components/layout/login";
import Auth from "@/hooks/auth";

const page = () => {
  const { loadSesion } = Auth();
  return <Login></Login>;
};

export default page;
