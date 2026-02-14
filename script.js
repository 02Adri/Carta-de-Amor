let nombre = "";

const mensajes = [
`Querid@ {nombre},

Hoy quiero recordarte lo especial que eres.
Tu sonrisa ilumina momentos difíciles
y tu cariño es un regalo maravilloso.

Gracias por existir 💖`,

`Hola {nombre},

Eres una persona increíble.
Tu bondad y alegría contagian felicidad.
Nunca olvides lo valioso que eres.

Feliz Día del Amor y la Amistad 💕`,

`{nombre},

Que este día esté lleno de abrazos,
sonrisas sinceras
y momentos inolvidables.

Siempre estaré agradecido por ti ❤️`
];

function iniciar(){
  nombre = document.getElementById("username").value.trim();
  if(nombre === ""){
    alert("Escribe tu nombre primero 💖");
    return;
  }

  const musica = document.getElementById("musica");
  if(musica){
    musica.play().catch(error => {
      console.log("Autoplay bloqueado por el navegador");
    });
  }

  document.getElementById("intro").style.display="none";
  crearSobre();
}

function crearSobre(){
  const zona = document.getElementById("zonaCartas");

  const sobre = document.createElement("div");
  sobre.classList.add("sobre");

  sobre.innerHTML = `
    <div class="tapa"></div>
    <p style="margin-top:140px;color:#c9184a;">Toca para abrir 💌</p>
  `;

  sobre.onclick = ()=> abrirCarta(sobre);

  zona.appendChild(sobre);
}

function abrirCarta(sobre){

  sobre.classList.add("abierto");

  const sonido = new Audio("assets/open.mp3");
  sonido.play();

  const random = Math.floor(Math.random()*mensajes.length);
  let mensaje = mensajes[random].replace("{nombre}",nombre);

  setTimeout(()=>{
    sobre.innerHTML = `
      <div class="cartaContenido"></div>
    `;
    efectoMaquina(mensaje, sobre.querySelector(".cartaContenido"));
  },800);

  lanzarCorazones();

  sobre.onclick=null;

  setTimeout(()=>{
    crearSobre();
  },4000);
}

function efectoMaquina(texto, elemento){
  let i = 0;
  const velocidad = 35;

  function escribir(){
    if(i < texto.length){
      elemento.textContent += texto.charAt(i);
      i++;
      setTimeout(escribir, velocidad);
    }
  }
  escribir();
}

function lanzarCorazones(){
  for(let i=0;i<30;i++){
    const heart=document.createElement("div");
    heart.classList.add("corazon");
    heart.innerHTML="❤️";

    const size = Math.random()*20+20;
    heart.style.fontSize=size+"px";

    heart.style.left=Math.random()*100+"vw";
    heart.style.bottom="0";

    document.body.appendChild(heart);

    setTimeout(()=>heart.remove(),5000);
  }
}
