"use client";
import { api } from "@/const/api";
import { TPetPublications, Tpublication } from "@/models/home/publications";
import axios from "axios";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
const PublicationsPets = (petId?: string) => {
  const [publicationsList, setPublicationsList] = useState<Tpublication[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const token = Cookies.get("token");
  const getPublications = async () => {
    setLoading(true);
    try {
      const pet = await axios.get(`${api}/pet-publications`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { petId },
      });

      const data: TPetPublications[] = pet.data;

      const publications = await Promise.all(
        data.map((i) =>
          axios
            .get(`${api}/publication/${i.publicationId}`, {
              headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => res.data),
        ),
      );

      setPublicationsList(publications);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPublications();
  }, []);
  return {
    publicationsList,
    loading,
    getPublications
  };
};

export default PublicationsPets;
