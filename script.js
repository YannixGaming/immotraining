
const biensImmobiliers = [
  {
    type: "Maison avec piscine",
    ville: "Avignon",
    prix: 385000,
    surface: 145,
    chambres: 4,
    detail: "Piscine, jardin et garage",
    photo: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"
  },
  {
    type: "Appartement moderne",
    ville: "Marseille",
    prix: 245000,
    surface: 85,
    chambres: 3,
    detail: "Balcon et parking",
    photo: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
  },
  {
    type: "Villa avec jardin",
    ville: "Nîmes",
    prix: 420000,
    surface: 160,
    chambres: 5,
    detail: "Grand jardin et terrasse",
    photo: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
  },
  {
    type: "Maison de campagne",
    ville: "Saint-Rémy-de-Provence",
    prix: 350000,
    surface: 130,
    chambres: 4,
    detail: "Terrain arboré",
    photo: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800"
  },
  {
    type: "Appartement avec terrasse",
    ville: "Montpellier",
    prix: 215000,
    surface: 72,
    chambres: 2,
    detail: "Grande terrasse",
    photo: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800"
  },
  {
    type: "Maison familiale",
    ville: "Cavaillon",
    prix: 295000,
    surface: 115,
    chambres: 4,
    detail: "Garage et jardin",
    photo: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800"
  },
  {
    type: "Studio étudiant",
    ville: "Aix-en-Provence",
    prix: 125000,
    surface: 28,
    chambres: 1,
    detail: "Proche des commerces",
    photo: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800"
  },
  {
    type: "Villa de luxe",
    ville: "Salon-de-Provence",
    prix: 590000,
    surface: 190,
    chambres: 5,
    detail: "Piscine et prestations haut de gamme",
    photo: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800"
  },
  {
    type: "Appartement rénové",
    ville: "Lyon",
    prix: 275000,
    surface: 78,
    chambres: 3,
    detail: "Entièrement rénové",
    photo: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800"
  },
  {
    type: "Maison traditionnelle",
    ville: "Orange",
    prix: 260000,
    surface: 105,
    chambres: 3,
    detail: "Terrasse et jardin",
    photo: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800"
  }
];

function startGame() {
  document.querySelector("main").innerHTML = `
    <section class="welcome">
      <h2>🏡 Mission 1 : vendre une maison</h2>
      <p>Tu es agent immobilier. Un propriétaire te confie sa maison à vendre.</p>

      <h3>📍 Le bien immobilier</h3>
      <p><strong>Localisation :</strong> Avignon</p>
      <p><strong>Prix :</strong> 285 000 €</p>
      <p><strong>Surface :</strong> 120 m²</p>
      <p><strong>Chambres :</strong> 4</p>
      <p><strong>Extérieur :</strong> Jardin de 350 m²</p>
      <p><strong>Autres informations :</strong> Garage, terrasse et cuisine équipée.</p>

      <h3>✍️ À toi de jouer !</h3>
      <p>Rédige une annonce immobilière professionnelle.</p>

      <textarea id="annonce" rows="8"
        placeholder="Rédige ton annonce ici..."
        style="width:100%; padding:12px; font-size:16px;"></textarea>

      <br>
      <button onclick="corrigerAnnonce()">Valider mon annonce</button>
      <div id="resultat"></div>
      <button onclick="afficherCatalogue()">Retour au catalogue</button>
    </section>
  `;
}

function corrigerAnnonce() {
  const annonce = document.getElementById("annonce").value.trim();
  const resultat = document.getElementById("resultat");

  if (annonce.length < 30) {
    resultat.innerHTML = "<p>⚠️ Ton annonce est trop courte. Développe-la davantage !</p>";
    return;
  }

  const texte = annonce.toLowerCase();
  const criteres = [
    ["avignon", "Localisation"],
    ["285", "Prix"],
    ["120", "Surface"],
    ["chambre", "Chambres"],
    ["jardin", "Jardin"],
    ["garage", "Garage"],
    ["terrasse", "Terrasse"]
  ];

  const reussites = criteres.filter(c => texte.includes(c[0]));
  const note = Math.round(reussites.length / criteres.length * 10);

  resultat.innerHTML = `
    <h2>🏆 Résultat de ta mission</h2>
    <h1>${note}/10</h1>
    <p>Tu as intégré ${reussites.length} informations sur 7.</p>
    <p><strong>Informations présentes :</strong>
    ${reussites.map(c => c[1]).join(", ") || "Aucune"}.</p>
    <p>${note >= 8 ? "Excellent travail !" : "Continue à progresser : pense à intégrer toutes les caractéristiques du bien."}</p>
    <button onclick="startGame()">Recommencer</button>
  `;
}

function afficherCatalogue() {
  const contenu = document.querySelector("main");

  contenu.innerHTML = `
    <section class="welcome">
      <h2>🏡 Catalogue immobilier</h2>
      <p>Choisis un bien pour commencer ta mission.</p>
    </section>

    <section class="stats">
      ${biensImmobiliers.map((bien, index) => `
        <div>
          <img src="${bien.photo}" alt="${bien.type}"
          style="width:100%; height:180px; object-fit:cover; border-radius:12px;">
          <h3>${bien.type}</h3>
          <p>📍 ${bien.ville}</p>
          <p>💶 ${bien.prix.toLocaleString("fr-FR")} €</p>
          <p>📐 ${bien.surface} m²</p>
          <p>🛏️ ${bien.chambres} chambre(s)</p>
          <p>${bien.detail}</p>
          <button onclick="choisirBien(${index})">Choisir ce bien</button>
        </div>
      `).join("")}
    </section>
    <button onclick="retourAccueil()">🏠 Accueil</button>
  `;
}

function choisirBien(index) {
  const bien = biensImmobiliers[index];
  alert("Tu as choisi : " + bien.type + " à " + bien.ville);
}

function retourAccueil() {
  location.reload();
}
