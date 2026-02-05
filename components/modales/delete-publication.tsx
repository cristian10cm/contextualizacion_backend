"use client";
import { useState } from "react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import axios from "axios";
import { api } from "@/const/api";
import Cookies from "js-cookie";
interface DeletePublicationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  config: { id: string; domain: string };
}

export function DeletePublicationModal({
  open,
  onOpenChange,
  onConfirm,
  config,
  title = "Eliminar publicación",
  description = "¿Estás seguro de que deseas eliminar esta publicación? Esta acción no se puede deshacer.",
}: DeletePublicationModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const token = Cookies.get("token");
  const handleDelete = async () => {
    try {
      setIsLoading(true);
      await axios.delete(`${api}/${config.domain}/${config.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      await onConfirm();
      onOpenChange(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isLoading}
          >
            {isLoading ? "Eliminando..." : "Eliminar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
