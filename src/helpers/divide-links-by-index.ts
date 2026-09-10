import type { PagesEnum } from "@/types";
import type { CollectionEntry } from "astro:content";

export function divideLinksByIndex(
  articles: CollectionEntry<PagesEnum>[],
  pageIndex: number
) {
  const totalArticles = articles.length;

  // Si el número de artículos es menor que 8, devolvemos todos los enlaces
  if (totalArticles < 8) {
    return articles;
  }

  // Si el número de artículos es entre 8 y 16, seguimos la lógica anterior (mitades)
  if (totalArticles >= 8 && totalArticles < 16) {
    const half = Math.ceil(totalArticles / 2);

    if (pageIndex % 2 === 0) {
      return articles.slice(0, half); // Primera mitad si el índice es par
    } else {
      return articles.slice(half); // Segunda mitad si el índice es impar
    }
  }

  // Inicializar partitionSize con un valor por defecto
  let partitionSize: number = 4;

  // Ajustar partitionSize según la cantidad de artículos
  if (totalArticles >= 30) {
    partitionSize = 6; // Para más de 30 artículos, fraccionar en partes de 6
  } else if (totalArticles >= 16) {
    partitionSize = 4; // Para entre 16 y 30 artículos, fraccionar en partes de 4
  }

  // Dividimos los artículos en secciones
  const totalSections = Math.ceil(totalArticles / partitionSize);
  const currentSection = pageIndex % totalSections;
  const startSection = partitionSize * currentSection;

  return articles.slice(startSection, startSection + partitionSize);
}
