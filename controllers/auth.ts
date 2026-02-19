"use client";

import { api } from "@/const/api";
import axios from "axios";
import { toast } from "sonner";
import GoTo from "./goTo";
import { useCallback, useEffect, useState } from "react";
import Cookies from "js-cookie";
const Auth = () => {
  const [loadSesion, setLoadSesion] = useState<boolean>(false);
  const goToPath = GoTo();
  const token = Cookies.get("token");
  const auth = useCallback(async () => {
    try {
      await axios.get(`${api}/auth/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setLoadSesion(true);
      goToPath({ path: `/` });
    } catch {
      toast.error(`Sesión caducada, vuelve a iniciar sesión`);
      setTimeout(() => {
        goToPath({ path: `/login/` });
      }, 1000);
    } finally {
      setLoadSesion(false);
    }
  }, []);
  useEffect(() => {
    auth();
  }, [auth]);
  return { loadSesion };
};

export default Auth;
