"use client";
import { api } from "@/const/api";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Cookies from "js-cookie";
import SendComment from "./send-comment";
import { Tlikes } from "@/models/home/likes";
const LikesHook = (publicationId: string) => {
  const [likes, setLikes] = useState<Tlikes[]>([]);
  const [loading, setLoading] = useState(false);
  const { message, setMessage, postMessage } = SendComment(publicationId);
  const divRef = useRef<HTMLDivElement | null>(null);
  const token = Cookies.get("token");
  const newLike = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const like = await postMessage();
    setLikes((prev) => [...prev, like]);
    divRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  const getLikes = async () => {
    setLoading(true);
    try {
      const pet = await axios.get(`${api}/like`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          publicationId: publicationId,
        },
      });
      console.log(pet.data);
      setLikes(pet.data);
    } catch {
      console.log("No se logro traer los likes");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getLikes();
  }, []);
  return { likes, loading, message, divRef, setMessage, newLike };
};

export default LikesHook;
