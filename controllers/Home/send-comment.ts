"use client";

import { api } from "@/const/api";
import axios from "axios";
import { useState } from "react";
import Cookies from "js-cookie";
const SendComment = (idPublication: string) => {
  const [message, setMessage] = useState<string>("");
  const token = Cookies.get("token");
  const userId = Cookies.get("id");
  const postMessage = async () => {
    if (!userId) return;
    try {
      const post = await axios.post(
        `${api}/comment`,
        {
          content: message,
          userId,
          publicationId: idPublication,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setMessage("")
      console.log(post.data);
      return post.data;
    } catch (err) {
      console.log("Error al envíar comentario ", err);
    } finally {
    }
  };
  return {
    message,
    setMessage,
    postMessage,
  };
};

export default SendComment;
