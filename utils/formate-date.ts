export const formatDate = (d: string) => {
  const date = new Date(d);
  const formattedDate = date.toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  return formattedDate
};
