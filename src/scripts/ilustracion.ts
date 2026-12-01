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
  } else if (cupon?.emoji) {
    caja.textContent = cupon.emoji;
  }
  caja.hidden = !caja.hasChildNodes();
}
