"use client";
import { api } from "@/const/api";
import axios from "axios";
import Cookies from "js-cookie";
import React, { useEffect, useState } from "react";
type state = { status: boolean; exist: boolean; id: string };
const LikesCommentsModal = (
  idPublication: string,
  // userId: string,
  count: number,
  commets: number
) => {
  const [openComments, setOpenComments] = useState<boolean>(false);
  const [openLikes, setLikes] = useState<boolean>(false);
  const [countLikes, setCountLikes] = useState<number>(count);
  const [countComments, setCountCommmets] = useState<number>(commets);
  const [isLiked, setIsLiked] = useState<state>({
    status: false,
    exist: false,
    id: "",
  });
  const token = Cookies.get("token");
  const userId  = Cookies.get('id')
  const verifyLike = async () => {
    try {
      const pet = await axios.get(`${api}/like`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: { userId, publicationId: idPublication },
      });
      if (pet.data.id) {
        setIsLiked({
          status: pet.data.Isliked,
          exist: true,
          id: pet.data.id,
        });
      } else {
        setIsLiked({
          status: false,
          exist: false,
          id: "",
        });
      }
    } catch (err) {
      console.log("No se pudo realizar el like");
    }
  };
  const reaction = async () => {
    if (!isLiked.exist) {
      try {
        const newReaction = await axios.post(
          `${api}/like`,
          {
            userId: userId,
            publicationId: idPublication,
            Isliked: true,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        console.log(newReaction);
        setIsLiked({ exist: true, status: true, id: newReaction.data.id });
        setCountLikes((prev) => prev + 1);
      } catch {
        console.log("Nose pudo crear el like");
      }
    } else if (isLiked.exist) {
      try {
        const newReaction = await axios.delete(`${api}/like/${isLiked.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log("Delete: ");
        setIsLiked({
          exist: false,
          status: false,
          id: "",
        });
        setCountLikes((prev) => prev - 1);
      } catch {
        console.log("Nose pudo crear el like");
      }
    }
  };
  useEffect(() => {
    verifyLike();
  }, []);
  return {
    openComments,
    openLikes,
    isLiked,
    countComments,
    countLikes,
    setLikes,
    reaction,
    setOpenComments,
    setCountCommmets,
  };
};

export default LikesCommentsModal;
