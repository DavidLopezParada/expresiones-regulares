const patronImg = /<img[^>]*src="(?<url>[^"]*)"[^>]*>/g;

const pintarImagen = (enlace: string): void => {
  const resultado = document.getElementById("resultado");
  if (resultado) {
    const tarjeta = document.createElement("div");

    const imagen = document.createElement("img");
    imagen.src = enlace;

    const link = document.createElement("a");
    link.href = enlace;
    link.textContent = enlace;

    tarjeta.appendChild(imagen);
    tarjeta.appendChild(link);
    resultado.appendChild(tarjeta);
  }
};

const extraerImagenes = (html: string): void => {
  let coincidencia = patronImg.exec(html);
  while (coincidencia) {
    if (coincidencia.groups) {
      pintarImagen(coincidencia.groups.url);
    }
    coincidencia = patronImg.exec(html);
  }
};

const boton = document.getElementById("extraer");
const textarea = document.getElementById("html");
const resultado = document.getElementById("resultado");

if (boton && textarea instanceof HTMLTextAreaElement && resultado) {
  boton.addEventListener("click", () => {
    resultado.innerHTML = "";
    extraerImagenes(textarea.value);
  });
}