"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SelectPet from "../common/select-pet";
import { usePetForm } from "@/controllers/pets/usePetForm";
import SelectRaza from "../common/select-breeds";
type Props = {
  authorId: string;
  initialData?: {
    img?: string;
    description?: string;
  };
  onSuccess?: () => void;
};

const PetDialogForm = ({ authorId, initialData, onSuccess }: Props) => {
  const { register, setValue, onSubmit, errors, isSubmitting, isEdit } =
    usePetForm({
      initialData: { ...initialData,ownerId: authorId },
      onSuccess,
    });

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={isEdit ? "outline" : "default"}>
          {isEdit ? "Editar" : "Nueva mascota"}
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Editar publicación" : "Crear publicación"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4">
          {/* Imagen */}
            <div>
            <Input
              placeholder="Nombre de la mascota"
              {...register("name", {
                required: "El nombre es obligatorio",
              })}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>
          <div>
            <Input
              placeholder="Edad de la mascota"
              {...register("age", {
                required: "La edad es obligatorio",
              })}
              type="number"
            />
            {errors.age && (
              <p className="text-sm text-red-500">{errors.age.message}</p>
            )}
          </div>
          <div>
            <Input
              placeholder="URL de foto de la mascota"
              {...register("imgPet", {
                required: "La imagen es obligatoria",
              })}
            />
            {errors.imgPet && (
              <p className="text-sm text-red-500">{errors.imgPet.message}</p>
            )}
          </div>
          

          {/* Descripción */}
          <div>
            <textarea
              {...register("description", {
                required: "La descripción es obligatoria",
                minLength: {
                  value: 5,
                  message: "Mínimo 5 caracteres",
                },
              })}
              placeholder="Descripción"
              className="w-full min-h-[100px] rounded-md border p-2"
            />
            {errors.description && (
              <p className="text-sm text-red-500">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Select */}

          <SelectRaza register={register} ></SelectRaza>
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isEdit ? "Guardar cambios" : "Publicar"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PetDialogForm;
