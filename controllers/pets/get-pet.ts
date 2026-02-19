"use client";
import { api } from "@/const/api";
import axios from "axios";
import React, { useCallback, useEffect, useState } from "react";
import Cookies from "js-cookie";
import { Tpet } from "@/models/pet";
import { usePathname } from "next/navigation";

const GetPetHook = (ownerId: string, typeId?: string) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [pets, setPets] = useState<Tpet[]>([]);
  const token = Cookies.get("token");
  const id = Cookies.get("id");
  const pathName = usePathname();
  const [showModal, setModal] = useState<boolean>(false);

  const [selected, setSelected] = useState<Partial<Tpet>>();
  const getpet = useCallback(async () => {
    setLoading(true);
    try {
      const pet = await axios.get(`${api}/pets`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          ownerId: ownerId,
          typeId: typeId,
        },
      });
      setPets(pet.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    if (pathName.includes(id as string)) {
      setModal(true);
    }
    getpet();
  }, [getpet]);
  return {
    loading,
    pets,
    setPets,
    showModal,
    selected,
    id,
    getpet,
  };
};

export default GetPetHook;
