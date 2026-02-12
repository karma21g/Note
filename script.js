// ======================
// Données
const database = {
  anime:[
    {title:"Naruto", image:"https://via.placeholder.com/250?text=Naruto"},
    {title:"One Piece", image:"https://via.placeholder.com/250?text=One+Piece"},
    {title:"Death Note", image:"https://via.placeholder.com/250?text=Death+Note"},
    {title:"Jujutsu Kaisen", image:"https://via.placeholder.com/250?text=JJK"},
    {title:"Attack on Titan", image:"https://via.placeholder.com/250?text=AOT"},
    {title:"My Hero Academia", image:"https://via.placeholder.com/250?text=MHA"},
    {title:"Demon Slayer", image:"https://via.placeholder.com/250?text=DS"},
    {title:"Fullmetal Alchemist", image:"https://via.placeholder.com/250?text=FMA"},
    {title:"Tokyo Revengers", image:"https://via.placeholder.com/250?text=TR"},
    {title:"Bleach", image:"https://via.placeholder.com/250?text=Bleach"}
  ],
  film:[
    {title:"Inception", image:"https://via.placeholder.com/250?text=Inception"},
    {title:"Interstellar", image:"https://via.placeholder.com/250?text=Interstellar"},
    {title:"Matrix", image:"https://via.placeholder.com/250?text=Matrix"},
    {title:"Parasite", image:"https://via.placeholder.com/250?text=Parasite"},
    {title:"Avatar", image:"https://via.placeholder.com/250?text=Avatar"},
    {title:"The Dark Knight", image:"https://via.placeholder.com/250?text=Dark+Knight"},
    {title:"Titanic", image:"https://via.placeholder.com/250?text=Titanic"},
    {title:"Forrest Gump", image:"https://via.placeholder.com/250?text=Forrest+Gump"},
    {title:"Gladiator", image:"https://via.placeholder.com/250?text=Gladiator"},
    {title:"The Godfather", image:"https://via.placeholder.com/250?text=Godfather"}
  ],
  game:[
    {title:"Zelda BOTW", image:"https://via.placeholder.com/250?text=Zelda"},
    {title:"Minecraft", image:"https://via.placeholder.com/250?text=Minecraft"},
    {title:"God of War", image:"https://via.placeholder.com/250?text=GOW"},
    {title:"Elden Ring", image:"https://via.placeholder.com/250?text=Elden+Ring"},
    {title:"GTA V", image:"https://via.placeholder.com/250?text=GTA+V"},
    {title:"Cyberpunk 2077", image:"https://via.placeholder.com/250?text=Cyberpunk"},
    {title:"Horizon Forbidden West", image:"https://via.placeholder.com/250?text=Horizon"},
    {title:"Overwatch", image:"https://via.placeholder.com/250?text=Overwatch"},
    {title:"The Witcher 3", image:"https://via.placeholder.com/250?text=Witcher+3"},
    {title:"Mario Kart", image:"https://via.placeholder.com/250?text=Mario+Kart"}
  ],
  Partenaire:[
    {title:"Attention", image:"https://via.placeholder.com/250?text=Bohemian+Rhapsody"},
    {title:"Presence", image:"https://via.placeholder.com/250?text=Thriller"},
    {title:"Confort", image:"https://via.placeholder.com/250?text=Imagine"},
    {title:"Protection", image:"https://via.placeholder.com/250?text=Shape+of+You"},
    {title:"Maturité", image:"https://via.placeholder.com/250?text=Billie+Jean"},
    {title:"Fidelité", image:"image/fidelite.jpg"},
    {title:"Amour", image:"https://via.placeholder.com/250?text=Lose+Yourself"},
    {title:"Passion", image:"https://via.placeholder.com/250?text=Hey+Jude"},
    {title:"Ecoute", image:"https://via.placeholder.com/250?text=Blinding+Lights"},
    {title:"Confiance", image:"image/confiance.jpg"}
  ]
};

// ======================
// Variables
let currentCategory;
let currentItem;
let remainingItems = []; // œuvres encore non proposées
let username = localStorage.getItem("username") || "player_" + Math.floor(Math.random()*100000);
localStorage.setItem("username", username);
document.getElementById("username").innerText = username;

// ======================
// Créer boutons score 1→10
const scoreDiv = document.getElementById("score-buttons");
for(let i=1;i<=10;i++){
  const btn = document.createElement("button");
  btn.innerText = i;
  btn.onclick = ()=>rate(i);
  scoreDiv.appendChild(btn);
}

// ======================
// Démarrage
function start(cat){
  currentCategory = cat;
  document.getElementById("menu").style.display="none";
  document.getElementById("game").style.display="block";

  // copier les œuvres dans remainingItems
  remainingItems = [...database[currentCategory]];
  loadItem();
  updateStats();
}

function back(){
  document.getElementById("game").style.display="none";
  document.getElementById("menu").style.display="block";
}

// ======================
// Swipe / cartes
const cardEl = document.getElementById("card");

function loadItem(){
  if(remainingItems.length===0){
    alertFinal();
    return;
  }

  // prendre un item au hasard parmi les restants
  const idx = Math.floor(Math.random()*remainingItems.length);
  currentItem = remainingItems[idx];

  // retirer de la liste
  remainingItems.splice(idx,1);

  // afficher
  cardEl.querySelector("img").src = currentItem.image;
  cardEl.querySelector("h2").innerText = currentItem.title;
  cardEl.style.transform = "translateX(0px)";
}

// ======================
// Noter / passer
function rate(score){
  const key = username+"_"+currentCategory;
  const data = JSON.parse(localStorage.getItem(key) || "[]");
  data.push({title:currentItem.title, score});
  localStorage.setItem(key, JSON.stringify(data));
  updateStats();
  swipeRight();
}

function skip(){
  swipeLeft();
}

// ======================
// Swipe animation
function swipeRight(){
  cardEl.style.transform = "translateX(300px)";
  setTimeout(loadItem,300);
}
function swipeLeft(){
  cardEl.style.transform = "translateX(-300px)";
  setTimeout(loadItem,300);
}

// ======================
// Stats
function updateStats(){
  const key = username+"_"+currentCategory;
  const data = JSON.parse(localStorage.getItem(key) || "[]");
  const count = data.length;
  const avg = data.reduce((acc,e)=>acc+e.score,0)/Math.max(count,1);
  document.getElementById("stats").innerText = `Notés: ${count} | Moyenne: ${avg.toFixed(2)}`;
}

// ======================
// Final
function alertFinal(){
  const key = username+"_"+currentCategory;
  const data = JSON.parse(localStorage.getItem(key) || "[]");
  const count = data.length;
  if(count===0){
    alert("Tu n'as noté aucune œuvre !");
  } else {
    const avg = data.reduce((acc,e)=>acc+e.score,0)/count;
    alert(`🎉 Fin du tour !\nNotés: ${count}\nMoyenne finale: ${avg.toFixed(2)}`);
  }
  // revenir au menu
  back();
}