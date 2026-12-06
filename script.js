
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

let bienSelectionne = null;

function choisirBien(index) {
  bienSelectionne = biensImmobiliers[index];
  startGame();
}

function startGame() {
  if (!bienSelectionne) {
    alert("Choisis d'abord un bien immobilier dans le catalogue !");
    afficherCatalogue();
    return;
  }

  const bien = bienSelectionne;

  document.querySelector("main").innerHTML = `
    <section class="welcome">
      <h2>🏡 Mission : vendre un bien immobilier</h2>

      <p>Tu es agent immobilier. Un propriétaire te confie ce bien à vendre.</p>

      <h3>📍 Le bien immobilier</h3>

      <img src="${bien.photo}" alt="${bien.type}"
        style="width:100%; max-width:500px; border-radius:12px;">

      <p><strong>Type :</strong> ${bien.type}</p>
      <p><strong>Localisation :</strong> ${bien.ville}</p>
      <p><strong>Prix :</strong> ${bien.prix.toLocaleString("fr-FR")} €</p>
      <p><strong>Surface :</strong> ${bien.surface} m²</p>
      <p><strong>Chambres :</strong> ${bien.chambres}</p>
      <p><strong>Autres informations :</strong> ${bien.detail}</p>

      <h3>✍️ À toi de jouer !</h3>

      <p>Rédige une annonce immobilière professionnelle pour ce bien.</p>

      <textarea id="annonce" rows="8"
        placeholder="Présente ce logement, son prix, sa surface et ses avantages..."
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

  const bien = bienSelectionne;
  const texte = annonce.toLowerCase();

  const prixFormate = bien.prix.toLocaleString("fr-FR")
    .replace(/\s/g, "");

  const texteSansEspaces = texte.replace(/\s/g, "");

  const criteres = [
    ["Localisation", texte.includes(bien.ville.toLowerCase())],
    ["Prix", texteSansEspaces.includes(String(bien.prix)) ||
      texteSansEspaces.includes(prixFormate)],
    ["Surface", texteSansEspaces.includes(String(bien.surface) + "m²")],
    ["Chambres", texte.includes(String(bien.chambres)) &&
      texte.includes("chambre")],
    ["Type de bien", texte.includes(bien.type.toLowerCase())],
    ["Équipements et caractéristiques",
      bien.detail.toLowerCase().split(/[, ]+/)
        .filter(mot => mot.length > 3)
        .some(mot => texte.includes(mot))],
    ["Présentation attractive",
      ["idéal", "lumineux", "spacieux", "agréable",
       "magnifique", "charme", "calme", "exceptionnel"]
        .some(mot => texte.includes(mot))]
  ];

  const reussites = criteres.filter(c => c[1]);
  const note = Math.round(reussites.length / criteres.length * 10);

  resultat.innerHTML = `
    <h2>🏆 Résultat de ta mission</h2>
    <h1>${note}/10</h1>

    <p>Tu as intégré ${reussites.length} critères sur 7.</p>

    <p><strong>Informations présentes :</strong>
    ${reussites.map(c => c[0]).join(", ") || "Aucune"}.</p>

    <p><strong>Informations à améliorer :</strong>
    ${criteres.filter(c => !c[1]).map(c => c[0]).join(", ") || "Aucune"}.</p>

    <p>${note >= 8
      ? "Excellent travail ! Tu progresses comme un vrai agent immobilier."
      : "Continue à progresser : pense à intégrer les caractéristiques du bien et à rendre ton annonce attractive."}
    </p>

    <button onclick="startGame()">Recommencer</button>
    <button onclick="afficherCatalogue()">Choisir un autre bien</button>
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

          <button onclick="choisirBien(${index})">
            Choisir ce bien
          </button>
        </div>
      `).join("")}
    </section>

    <button onclick="retourAccueil()">🏠 Accueil</button>
  `;
}

function retourAccueil() {
  location.reload();
}
