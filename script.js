import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAb_AtYFZ7QGBi9SrzDlrFw3rXPhI4vbMk",
  authDomain: "polla-mundial-2026-2.firebaseapp.com",
  projectId: "polla-mundial-2026-2",
  storageBucket: "polla-mundial-2026-2.firebasestorage.app",
  messagingSenderId: "738978217750",
  appId: "1:738978217750:web:10b97c279d60b2981eda37"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
// ============================
// PARTIDOS DEL MUNDIAL
// ============================

const partidos = [
    ["🇿🇦","Sudáfrica","🇨🇦","Canadá"],
    ["🇧🇷","Brasil","🇯🇵","Japón"],
    ["🇩🇪","Alemania","🇵🇾","Paraguay"],
    ["🇳🇱","Países Bajos","🇲🇦","Marruecos"],
    ["🇨🇮","Costa de Marfil","🇳🇴","Noruega"],
    ["🇫🇷","Francia","🇸🇪","Suecia"],
    ["🇲🇽","México","🇪🇨","Ecuador"],
    ["🏴","Inglaterra","🇨🇩","RD Congo"],
    ["🇧🇪","Bélgica","🇸🇳","Senegal"],
    ["🇺🇸","Estados Unidos","🇧🇦","Bosnia y Herzegovina"],
    ["🇪🇸","España","🇦🇹","Austria"],
    ["🇵🇹","Portugal","🇭🇷","Croacia"],
    ["🇨🇭","Suiza","🇩🇿","Argelia"],
    ["🇦🇺","Australia","🇪🇬","Egipto"],
    ["🇦🇷","Argentina","🇨🇻","Cabo Verde"],
    ["🇨🇴","Colombia","🇬🇭","Ghana"]
];

const contenedor = document.getElementById("partidos");

// Crear tarjetas
partidos.forEach((p, i) => {

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <div class="equipo">
            <span>${p[0]}</span>
            <strong>${p[1]}</strong>
        </div>

        <div class="marcador">
            <input type="number" min="0" required id="l${i}">
            <span>VS</span>
            <input type="number" min="0" required id="v${i}">
        </div>

        <div class="equipo">
            <span>${p[2]}</span>
            <strong>${p[3]}</strong>
        </div>
    `;

    contenedor.appendChild(card);

});


// ============================
// ENVÍO DEL FORMULARIO
// ============================

document.getElementById("formulario").addEventListener("submit", async function(e){
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    if(nombre==""){
        alert("Ingrese su nombre.");
        return;
    }
    let pronosticos=[];
    for(let i=0;i<partidos.length;i++){
        let local=document.getElementById("l"+i).value;
        let visita=document.getElementById("v"+i).value;
        if(local=="" || visita==""){
            alert("Debe completar todos los partidos.");
            return;
        }
        pronosticos.push({
            partido: partidos[i][1]+" vs "+partidos[i][3],
            local: local,
            visita: visita
        });
    }
console.clear();
console.log("Participante:", nombre);
console.table(pronosticos);
try {
    await addDoc(collection(db, "pronosticos"), {
        nombre: nombre,
        pronosticos: pronosticos,
        fecha: serverTimestamp()
    });
    alert("✅ Pronóstico enviado correctamente.");
    document.getElementById("formulario").reset();
} catch (error) {
    console.error(error);
    alert("❌ Error enviando el pronóstico.");
}
});
