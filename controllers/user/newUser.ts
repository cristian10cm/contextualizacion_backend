"use client";
import React, { useState } from "react";
import Cookies from "js-cookie";
import GoTo from "../goTo";
import { toast } from "sonner";
import axios from "axios";
import { api } from "@/const/api";
import { Tuser } from "@/models/userInfo";
const NewUser = () => {
  const [useLogin, setLogin] = useState<Tuser>({
    name: "",
    id: "",
    email: "",
    rol: "person",
    description: "",
    country: "",
    city: "",
    photo: "",
    password: "",
  });
  const goTo = GoTo();
  const [loading, setLoading] = useState<boolean>(false);
  const authLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!useLogin.email) {
      toast.error("Debes colocar un correo valido");
      return;
    } else if (!useLogin.password) {
      toast.error("Coloca una clave valida");
      return;
    } else if (!useLogin.city) {
      toast.error("Coloca una ciudad valida");
      return;
    } else if (!useLogin.country) {
      toast.error("Coloca un país valido");
      return;
    } else if (!useLogin.photo) {
      toast.error("Coloca una imagen de perfil valida");
      return;
    } else if (!useLogin.description) {
      toast.error("Coloca una descripción valida");
      return;
    }
    try {
      setLoading(true);
      await axios.post(`${api}/users`, {
        email: useLogin.email,
        password: useLogin.password,
        name: useLogin.name,
        photo: useLogin.photo,
        description: useLogin.photo,
        country: useLogin.country,
        city: useLogin.city,
      });
      toast.success("Cuenta creada con exito, bienvenido: " + useLogin.name);
      setTimeout(() => {
        goTo({ path: `/login` });
      }, 2000);
    } catch {
      toast.error("No se logro crear cuenta");
    } finally {
      setLoading(false);
    }
  };
  return {
    loading,
    setLogin,
    authLogin,
  };
};

export default NewUser;
