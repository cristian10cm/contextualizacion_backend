"use client";
import { Tpublication } from "@/models/home/publications";
import React, { useState } from "react";
import { Card } from "../ui/card";
import { formatDate } from "@/utils/formate-date";
import FooterPublication from "./footer-publication";
import UserName from "./user-name";
import UserPhoto from "./user-photo";
import PetLabel from "./pet-label";
import { DeletePublicationModal } from "../modales/delete-publication";
import { Button } from "../ui/button";
import { Trash } from "lucide-react";

const PublicationSimple = ({
  pb,
  mod,
  onSuccess,
}: {
  pb: Tpublication;
  mod: boolean;
  onSuccess: () => void;
}) => {
  const [isOpen, setOpen] = useState<boolean>(false);
  return (
    <Card className="bg-gray-200 border-none w-full p-0 gap-0 overflow-hidden">
      <div className="p-4 space-y-2">
        <div className="flex gap-2 w-full">
          <UserPhoto user={pb.author} className="w-15 h-15" />
          <div>
            <UserName
              link={pb.author.id}
              ClassName="text-xl"
              nameUser={pb.author.name}
            />
            <p className="text-gray-600 text-sm">{formatDate(pb.createdAt)}</p>
          </div>
        </div>
        <div className="space-x-1">
          {pb.pets.length > 0 &&
            pb.pets.map((index, key) => <PetLabel pet={index} key={key} />)}
        </div>
        <p>{pb.description}</p>
      </div>

      <div className="w-full max-h-[200px]  flex  justify-center bg-black/5 ">
        <img src={pb.img} className="object-contain" />
      </div>
      {mod && (
        <DeletePublicationModal
          config={{
            id: pb.id,
            domain: "publication",
          }}
          open={isOpen}
          onOpenChange={() => setOpen(false)}
          onConfirm={onSuccess}
        />
      )}
      {
        <div className="flex justify-between items-center">
          <FooterPublication
            idPublication={pb.id}
            userId={pb.author.id}
            like={pb._count.likes}
            comments={pb._count.comments}
          />
          {mod && (
            <Button className="mr-5" onClick={() => setOpen(true)}>
              <Trash></Trash>
            </Button>
          )}
        </div>
      }
    </Card>
  );
};

export default PublicationSimple;
