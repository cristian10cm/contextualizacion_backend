"use client";
import { api } from "@/const/api";
import axios from "axios";
import { useCallback, useEffect, useState } from "react";
const GetBreedsHook = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [breeds, setPets] = useState<{id:string,name:string}[]>([]);
  const getpet = useCallback(async () => {
    setLoading(true);
    try {
      const pet = await axios.get(`${api}/breeds`);
      setPets(pet.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    getpet();
  }, [getpet]);
  return {
    loading,
    breeds,
  };
};

export default GetBreedsHook;
