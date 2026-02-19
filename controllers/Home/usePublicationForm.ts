"use client";

import axios from "axios";
import { useForm } from "react-hook-form";
import Cookies from "js-cookie";
import { api } from "@/const/api";

export type PublicationFormData = {
  img: string;
  description: string;
  authorId: string;
  petId: string;
};

type Props = {
  publicationId?: string;
  initialData?: Partial<PublicationFormData>;
  onSuccess?: () => void;
};

export const usePublicationForm = ({
  publicationId,
  initialData,
  onSuccess,
}: Props) => {
  const isEdit = Boolean(publicationId);
  const id = Cookies.get("id");
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<PublicationFormData>({
    defaultValues: {
      img: initialData?.img ?? "",
      description: initialData?.description ?? "",
      authorId: id,
      petId: initialData?.petId ?? "",
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      if (isEdit) {
        await axios.patch(`${api}/publication`, data, {
          headers: {
            Authorization: `Bearer ${Cookies.get("token")}`,
          },
        });
      } else {
        const petIds = data.petId ? data.petId :undefined;
        const pet = await axios.post(
          `${api}/publication`,
          {
            ...data,
            petIds: petIds ? [petIds] : undefined,
          },
          {
            headers: {
              Authorization: `Bearer ${Cookies.get("token")}`,
            },
          },
        );
        console.log(`id de la ${pet.data}`);
        reset();
      }

      onSuccess?.();
    } catch (error) {
      console.error(error)
      console.log(data);
    }
  });

  return {
    register,
    setValue,
    onSubmit,
    errors,
    isSubmitting,
    isEdit,
  };
};
