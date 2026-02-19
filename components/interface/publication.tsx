"use client";

import PublicationsHook from "@/controllers/Home/publications";
import PublicationSimple from "../common/publication-simple";
import PublicationDialogForm from "../modales/publication-modal";

const Publications = ({ userId }: { userId?: string }) => {
  const { publicationsList, selected, getPublications, showModal } =
    PublicationsHook(userId);
  return (
    <div className="space-y-4  space-x-4 w-full">
      {showModal && (
        <PublicationDialogForm
          authorId={userId as string}
          initialData={selected}
          onSuccess={getPublications}
        />
      )}
      {publicationsList
        .toSorted((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
        .map((index, key) => (
          <PublicationSimple
            onSuccess={getPublications}
            key={key}
            pb={index}
            mod={showModal}
          />
        ))}
    </div>
  );
};

export default Publications;
