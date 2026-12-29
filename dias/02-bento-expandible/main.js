const bento = document.querySelector(".bento");

function marcar(panel, abierto) {
  panel.classList.toggle("expandido", abierto);
  panel
    .querySelector(".panel__boton")
    .setAttribute("aria-expanded", String(abierto));
  if (!abierto) panel.classList.remove("listo");
}

function panelAbierto() {
  return bento.querySelector(".panel.expandido");
}

bento.addEventListener("click", (event) => {
  const boton = event.target.closest(".panel__boton");
  if (!boton) return;

  const panel = boton.closest(".panel");
  const estabaAbierto = panel.classList.contains("expandido");
  const anterior = panelAbierto();

  if (anterior) marcar(anterior, false);
  if (!estabaAbierto) marcar(panel, true);
});

bento.addEventListener("transitionend", (event) => {
  if (event.target !== bento) return;
  if (!event.propertyName.startsWith("grid-template")) return;

  panelAbierto()?.classList.add("listo");
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  const panel = panelAbierto();
  if (!panel) return;

  marcar(panel, false);
  panel.querySelector(".panel__boton").focus();
});
