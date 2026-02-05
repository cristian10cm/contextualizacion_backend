export const formatDateShort = (d: string) => {
  const date = new Date(d);
  const formattedDate = date.toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  return formattedDate
};
