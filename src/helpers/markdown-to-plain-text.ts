import { marked } from "marked";
import { convert } from "html-to-text";

// const marked = require('marked');

export function markdownToPlainText(markdown: string) {
  // Convertir Markdown a HTML
  const html = marked(markdown) as string;

  // Convertir HTML a texto plano
  const plainText = convert(html, {
    wordwrap: false,
  });

  return plainText;
}
// // Ejemplo de uso
// const markdownText = `
// # Título

// Este es un **texto en negrita** y *texto en cursiva*.

// - Lista de elementos
//   - Elemento 1
//   - Elemento 2

// [Enlace](https://www.ejemplo.com)
// `;

// const plainText = markdownToPlainText(markdownText);
// console.log(plainText);
