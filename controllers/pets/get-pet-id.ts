"use client";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { Tpet } from "@/models/pet";
import axios from "axios";
import { api } from "@/const/api";
const GetPetId = (petId: string) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [pet, setPet] = useState<Tpet>();
  const token = Cookies.get("token");

  const getpet = async () => {
    setLoading(true);
    try {
      const pet = await axios.get(`${api}/pets/${petId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      });
      setPet(pet.data);
      console.log(pet.data)
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getpet();
  }, []);
  return {
    loading,
    pet,
    setPet,
  };
};

export default GetPetId;
