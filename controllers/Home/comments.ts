"use client";
import { api } from "@/const/api";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import Cookies from "js-cookie";
import { Tcomments } from "@/models/home/comments";
import SendComment from "./send-comment";
const CommentsHook = (
  publicationId: string,
  count: number,
  setCountComments: React.Dispatch<React.SetStateAction<number>>
) => {
  const [comments, setComments] = useState<Tcomments[]>([]);
  const [loading, setLoading] = useState(false);
  const { message, setMessage, postMessage } = SendComment(publicationId);
  const divRef = useRef<HTMLDivElement | null>(null);
  const token = Cookies.get("token");
  const newComment = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const comment = await postMessage();
    setComments((prev) => [...prev, comment]);
    setCountComments((prev) => prev + 1);

    divRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  const getComments = async () => {
    setLoading(true);
    try {
      const pet = await axios.get(`${api}/comment`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          publicationId: publicationId,
        },
      });
      console.log(pet.data);
      setComments(pet.data);
    } catch {
      console.log("No se logro traer los likes");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getComments();
  }, []);
  return { comments, loading, message, divRef, setMessage, newComment };
};

export default CommentsHook;
