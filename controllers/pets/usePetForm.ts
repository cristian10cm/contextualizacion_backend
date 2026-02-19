"use client";

import axios from "axios";
import { useForm } from "react-hook-form";
import Cookies from "js-cookie";
import { api } from "@/const/api";

export type PetFormData = {
  typeId: string;
  ownerId: string;
  age: string;
  name: string;
  description:string,
  imgPet:string,
  raceId:string
};

type Props = {
  publicationId?: string;
  initialData?: Partial<PetFormData>;
  onSuccess?: () => void;
};

export const usePetForm = ({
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
  } = useForm<PetFormData>({
    defaultValues: {
      imgPet: initialData?.imgPet ?? "",
      description: initialData?.description ?? "",
      ownerId: id,
      typeId: "beb794c0-9640-41bc-bdc1-8b7efb09522f",
      raceId:initialData?.raceId ?? "",
      age:initialData?.age ?? "",
      name:initialData?.name ?? ""
    },
  });

  const onSubmit = handleSubmit(async (data) => {
    try {
      if (isEdit) {
        await axios.patch(`${api}/pets`, data, {
          headers: {
            Authorization: `Bearer ${Cookies.get("token")}`,
          },
        });
      } else {
        const pet = await axios.post(
          `${api}/pets`,
          {...data,
            age:parseInt(data.age)
          },
          {
            headers: {
              Authorization: `Bearer ${Cookies.get("token")}`,
            },
          },
        );
        console.log(`Nueva mascota ${data.imgPet}`);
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
