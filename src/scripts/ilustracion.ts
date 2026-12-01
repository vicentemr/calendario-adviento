/** Pinta la imagen o el emoji del cupón debajo del título de la nota. */
export function pintarIlustracion(
  nota: HTMLElement,
  cupon: { titulo: string; emoji?: string; imagen?: string } | undefined,
) {
  const caja = nota.querySelector<HTMLElement>(".nota-ilustracion")!;
  caja.replaceChildren();
  caja.classList.remove("con-imagen");

  if (cupon?.imagen) {
    const img = document.createElement("img");
    img.src = cupon.imagen;
    img.alt = "";
    img.decoding = "async";
    caja.classList.add("con-imagen");
    caja.append(img);
  } else if (cupon?.emoji && esRutaDeImagen(cupon.emoji)) {
    // Emoji personalizado (GIF/PNG/WEBP/SVG): se pinta del tamaño de un emoji.
    const img = document.createElement("img");
    img.src = cupon.emoji;
    img.alt = "";
    img.decoding = "async";
    img.className = "emoji-imagen";
    caja.append(img);
  } else if (cupon?.emoji) {
    caja.textContent = cupon.emoji;
  }
  caja.hidden = !caja.hasChildNodes();
}

function esRutaDeImagen(texto: string) {
  return texto.startsWith("/") || /\.(gif|png|webp|svg|jpe?g)$/i.test(texto);
}
