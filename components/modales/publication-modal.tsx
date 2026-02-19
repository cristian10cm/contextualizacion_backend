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
import { usePublicationForm } from "@/controllers/Home/usePublicationForm";
import SelectPet from "../common/select-pet";
type Props = {
  authorId: string;
  initialData?: {
    img?: string;
    description?: string;
  };
  onSuccess?: () => void;
};

const PublicationDialogForm = ({ authorId, initialData, onSuccess }: Props) => {
  const { register, setValue, onSubmit, errors, isSubmitting, isEdit } =
    usePublicationForm({
      initialData: { ...initialData, authorId },
      onSuccess,
    });

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={isEdit ? "outline" : "default"}>
          {isEdit ? "Editar" : "Nueva publicación"}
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
              placeholder="URL de la imagen"
              {...register("img", {
                required: "La imagen es obligatoria",
              })}
            />
            {errors.img && (
              <p className="text-sm text-red-500">{errors.img.message}</p>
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

          <SelectPet register={register} id={authorId}></SelectPet>
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isEdit ? "Guardar cambios" : "Publicar"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PublicationDialogForm;
