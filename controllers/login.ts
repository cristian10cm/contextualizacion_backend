"use client";
import { use, useState } from "react";
import axios from "axios";
import {toast} from "sonner";
import { api } from "@/const/api";
import Cookies from "js-cookie";
import GoTo from "./goTo";
import { Tuser } from "@/models/userInfo";
const LoginHook = () => {
  const [useLogin, setLogin] = useState({
    email: "",
    password: "",
  });
  const cookies = Cookies;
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
    }
    try {
      setLoading(true);
      const pet = await axios.post(`${api}/auth/login`, {
        email: useLogin.email,
        password: useLogin.password,
      });
      const token = pet.data.access_token;
      const user: Tuser = pet.data.user;
      console.log(pet.data);
      cookies.set("token", token);
      cookies.set("name", user.name);
      cookies.set("id", user.id);
      toast.success("Inicio de sesión exitoso");
      goTo({ path: `/` });
    } catch {
      toast.error("No se logro ingresar");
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

export default LoginHook;
