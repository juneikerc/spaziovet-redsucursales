export const formatSlug = (str: string) =>
  str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Elimina caracteres diacríticos
    .replace(/[^a-zA-Z0-9\s]/g, "") // Elimina caracteres especiales
    .toLowerCase() // Convierte a minúsculas
    .replace(/\s+/g, "-"); // Reemplaza espacios con guiones
