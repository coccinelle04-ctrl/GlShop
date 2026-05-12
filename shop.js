// 1. Initialisation des données
let panierArticles = [];
const zonePanier = document.getElementById('pp-sect');

// 2. Préparation du panier (Affichage initial)
zonePanier.innerHTML = `
    <legend>Panier de commande</legend>
    <div id="liste-panier" style="margin-bottom: 15px; color: #333;">
        <p><i>Votre panier est vide</i></p>
    </div>
    <button id="btn-valider" style="background-color: #28a745; border: none; width: 16%; cursor: pointer;">
        Valider
    </button>
    
    <div id="zone-paiement" style="margin-top: 20px; display: none; border-top: 1px solid #333; padding-top: 10px;">
        <p><strong>Total à payer : <span id="total-final">0</span> Fcfa</strong></p>
        <p>Sélectionnez un mode de paiement :</p>
        <div style="display: flex; gap: 10px;">
            <button id="wave-pay" style="background-color: #1c93e4; border: none; width: 12%; flex: 1;">Wave</button>
            <button id="om-pay" style="background-color: #ff6600; border: none; width: 12%; flex: 1;">Orange Money</button>
        </div>
    </div>
`;

// 3. Sélection des nouveaux éléments créés
const listePanier = document.getElementById('liste-panier');
const zonePaiement = document.getElementById('zone-paiement');
const totalFinal = document.getElementById('total-final');
const btnValider = document.getElementById('btn-valider');

// 4. Sélection de TOUS les boutons "Ajouter" par leur classe unique 'btn'
const boutonsAjouter = document.querySelectorAll('.btn');

boutonsAjouter.forEach(bouton => {
    bouton.addEventListener('click', function() {
        // On récupère le texte du h4 qui est juste après la div parente du bouton
        // (Selon ta structure HTML : bouton et h4 sont dans une div)
        const texteArticle = this.nextElementSibling.innerText;
        
        // Extraction du prix (on ne garde que les chiffres)
        const prix = parseInt(texteArticle.replace(/[^\d]/g, ""));

        // Ajout au tableau
        panierArticles.push({ nom: texteArticle, prix: prix });

        // Mise à jour de la liste visuelle
        if (panierArticles.length === 1) listePanier.innerHTML = ""; 
        const item = document.createElement('div');
        item.innerHTML = `✅ ${texteArticle}`;
        item.style.fontSize = "13px";
        item.style.marginBottom = "5px";
        listePanier.appendChild(item);
        
        console.log("Article ajouté. Nombre d'articles :", panierArticles.length);
    });
});

// 5. Gestion du bouton Valider
btnValider.addEventListener('click', function() {
    if (panierArticles.length === 0) {
        alert("Veuillez ajouter des articles avant de valider.");
        return;
    }

    // Calcul de la somme totale avec la méthode reduce (très moderne)
    const somme = panierArticles.reduce((acc, article) => acc + article.prix, 0);

    totalFinal.innerText = somme.toLocaleString('fr-FR');
    zonePaiement.style.display = "block";
    this.style.display = "none"; // On cache le bouton valider
});

// 6. Petit bonus : Simulation de paiement
document.getElementById('wave-pay').addEventListener('click', () => alert("Redirection vers Wave..."));
document.getElementById('om-pay').addEventListener('click', () => alert("Redirection vers Orange Money..."));