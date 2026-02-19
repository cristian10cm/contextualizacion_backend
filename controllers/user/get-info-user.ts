"use client";

import { api } from "@/const/api";
import { Tuser } from "@/models/userInfo";
import axios from "axios";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
const GetInfoUser = (id: string) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [user, setUser] = useState<Tuser>();
  const token = Cookies.get("token");
  const verifyId = Cookies.get('id')
  const getInfo = async () => {
    setLoading(true);
    try {
      const pet = await axios.get(`${api}/users/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setUser(pet.data);
      console.log(pet.data)
    } catch(err) {
        console.log(err)
    } finally {
      setLoading(false);
    }
  };
  useEffect(()=>{
        getInfo()
  },[])
  return {
    loading,
    user,
    setUser,
    verifyId,
  }
};

export default GetInfoUser;
