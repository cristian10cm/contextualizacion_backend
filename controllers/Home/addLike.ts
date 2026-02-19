"use client";
import { api } from "@/const/api";
import { Tlikes } from "@/models/home/likes";
import axios from "axios";
import Cookies from "js-cookie";
import React, { useState } from "react";

const AddLike = (idPublication: string, isLiked: boolean) => {
  const [lastLike, setLastLike] = useState<Tlikes>();
  const token = Cookies.get("token");
  const userId = Cookies.get("id");
  const newLike = async () => {
    try {
      const pet = await axios.post(
        `${api}/like`,
        {
          Isliked: isLiked,
          userId,
          publicationId: idPublication,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (err) {
      console.log(err);
    }
  };
};

export default AddLike;
