"use client";
import { api } from "@/const/api";
import { Tpublication } from "@/models/home/publications";
import axios from "axios";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { usePathname } from "next/navigation";
const PublicationsHook = (userId?: string) => {
  const [publicationsList, setPublicationsList] = useState<Tpublication[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [selected, setSelected] = useState<Partial<Tpublication>>();
  const [showModal, setModal] = useState<boolean>(false);
  const pathName = usePathname();

  const token = Cookies.get("token");
  const id = Cookies.get("id");
  const getPublications = async () => {
    setLoading(true);
    try {
      const pet = await axios.get(`${api}/publication`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          authorId: userId,
        },
      });
      console.log(pet.data);
      setPublicationsList(pet.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (pathName.includes(id as string)) {
      setModal(true);
    }
    getPublications();
  }, []);
  return {
    publicationsList,
    token,
    loading,
    showModal,
    selected,
    getPublications,

    setSelected,
  };
};

export default PublicationsHook;
