const pads = document.querySelectorAll(".pad");
const pantalla = document.querySelector("#pantalla");

let audio;

function obtenerAudio() {
  audio ??= new AudioContext();
  if (audio.state === "suspended") {
    audio.resume();
  }
  return audio;
}

function reproducirNota(frecuencia) {
  const ctx = obtenerAudio();
  const ahora = ctx.currentTime;

  const oscilador = new OscillatorNode(ctx, {
    type: "triangle",
    frequency: frecuencia,
  });
  const volumen = new GainNode(ctx, { gain: 0 });

  volumen.gain.setValueAtTime(0, ahora);
  volumen.gain.linearRampToValueAtTime(0.4, ahora + 0.01);
  volumen.gain.exponentialRampToValueAtTime(0.001, ahora + 0.5);

  oscilador.connect(volumen).connect(ctx.destination);
  oscilador.start(ahora);
  oscilador.stop(ahora + 0.5);
}

function tocar(pad) {
  reproducirNota(Number(pad.dataset.frecuencia));
  pad.classList.add("activo");
  pantalla.textContent = `${pad.dataset.nota} · ${pad.querySelector("kbd").textContent}`;
}

document.addEventListener("keydown", (event) => {
  if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;

  const pad = document.querySelector(`.pad[data-tecla="${event.code}"]`);
  if (!pad) return;

  tocar(pad);
});

for (const pad of pads) {
  pad.addEventListener("click", () => tocar(pad));

  pad.addEventListener("transitionend", (event) => {
    if (event.propertyName !== "transform") return;
    pad.classList.remove("activo");
  });
}
