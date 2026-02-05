import React, { useCallback, useEffect, useState } from 'react'
import Cookies from 'js-cookie';
import axios from 'axios';
import { api } from '@/const/api';
const GetBreedHook = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [pets, setPets] = useState<[]>([]);
  const token = Cookies.get("token");

  const getpet = useCallback(async () => {
    setLoading(true);
    try {
      const pet = await axios.get(`${api}/pets`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          typeId: "5b3fdce0-9e73-4ba2-b06c-68f84b8983b4",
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
    getpet();
  }, [getpet]);
  return {
    loading,
    pets,
    setPets,
}
}

export default GetBreedHook
