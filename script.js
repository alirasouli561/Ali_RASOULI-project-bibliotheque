// ===============================
// script.js - Gestion de Bibliothèque
// ===============================

import { ajouterLivre, ajouterUtilisateur, emprunterLivre, retournerLivre, supprimerLivre, supprimerUtilisateur, bibliotheque } from './library.js';

// ===============================
// LOCALSTORAGE UTILS
// ===============================
function sauvegarderLocalStorage() {
    localStorage.setItem('bibliotheque', JSON.stringify(bibliotheque));
}

function chargerLocalStorage() {
    const data = localStorage.getItem('bibliotheque');
    if (data) {
        const obj = JSON.parse(data);
        Object.assign(bibliotheque, obj);
    }
}

// ===============================
// 1. GESTION DES LIVRES
// ===============================
const formLivre = document.getElementById("form-livre");
const listeLivresDiv = document.getElementById("liste-livres");

formLivre.addEventListener("submit", (e) => {
    e.preventDefault();
    const titre = document.getElementById("titre").value;
    const auteur = document.getElementById("auteur").value;
    const isbn = document.getElementById("isbn").value;
    const annee = parseInt(document.getElementById("annee").value);
    const genre = document.getElementById("genre").value;

    const resultat = ajouterLivre(titre, auteur, isbn, annee, genre);
    alert(resultat.message);
    afficherLivres();
    formLivre.reset();
    sauvegarderLocalStorage();
});

function afficherLivres() {
    listeLivresDiv.innerHTML = "";
    bibliotheque.livres.forEach(livre => {
        const div = document.createElement("div");
        div.style.display = "flex";
        div.style.alignItems = "center";
        div.style.marginBottom = "5px";

        const span = document.createElement("span");
        span.textContent = `ID: ${livre.id} | ${livre.titre} - ${livre.auteur} (${livre.annee}) | ISBN: ${livre.isbn} | ${livre.disponible ? 'Disponible' : 'Emprunté'}`;
        span.style.flex = "1";

        const btnSupprimer = document.createElement("button");
        btnSupprimer.textContent = "Supprimer";
        btnSupprimer.addEventListener("click", () => {
            const res = supprimerLivre(livre.id);
            alert(res.message);
            afficherLivres();
            afficherEmprunts();
            sauvegarderLocalStorage();
        });

        div.appendChild(span);
        div.appendChild(btnSupprimer);
        listeLivresDiv.appendChild(div);
    });
}

// ===============================
// 2. GESTION DES UTILISATEURS
// ===============================
const formUtilisateur = document.getElementById("form-utilisateur");
const listeUtilisateursDiv = document.getElementById("liste-utilisateurs");

formUtilisateur.addEventListener("submit", (e) => {
    e.preventDefault();
    const nom = document.getElementById("nom").value;
    const email = document.getElementById("email").value;
    const telephone = document.getElementById("telephone").value;

    const resultat = ajouterUtilisateur(nom, email, telephone);
    alert(resultat.message);
    afficherUtilisateurs();
    formUtilisateur.reset();
    sauvegarderLocalStorage();
});

function afficherUtilisateurs() {
    listeUtilisateursDiv.innerHTML = "";
    bibliotheque.utilisateurs.forEach(u => {
        const div = document.createElement("div");
        div.style.display = "flex";
        div.style.alignItems = "center";
        div.style.marginBottom = "5px";

        const span = document.createElement("span");
        span.textContent = `ID: ${u.id} | ${u.nom} | Email: ${u.email} | Tel: ${u.telephone}`;
        span.style.flex = "1";

        const btnSupprimer = document.createElement("button");
        btnSupprimer.textContent = "Supprimer";
        btnSupprimer.addEventListener("click", () => {
            const res = supprimerUtilisateur(u.id);
            alert(res.message);
            afficherUtilisateurs();
            afficherEmprunts();
            sauvegarderLocalStorage();
        });

        div.appendChild(span);
        div.appendChild(btnSupprimer);
        listeUtilisateursDiv.appendChild(div);
    });
}

// ===============================
// 3. GESTION DES EMPRUNTS
// ===============================
const formEmprunt = document.getElementById("form-emprunt");
const listeEmpruntsDiv = document.getElementById("liste-emprunts");

formEmprunt.addEventListener("submit", (e) => {
    e.preventDefault();
    const utilisateurId = parseInt(document.getElementById("utilisateurId").value);
    const livreId = parseInt(document.getElementById("livreId").value);

    const resultat = emprunterLivre(utilisateurId, livreId);
    alert(resultat.message);
    afficherEmprunts();
    afficherLivres();
    sauvegarderLocalStorage();
});

function afficherEmprunts() {
    listeEmpruntsDiv.innerHTML = "";
    bibliotheque.emprunts.forEach(emp => {
        const div = document.createElement("div");
        div.style.display = "flex";
        div.style.alignItems = "center";
        div.style.marginBottom = "5px";

        const span = document.createElement("span");
        span.textContent = `Emprunt ID: ${emp.id} | Utilisateur: ${emp.utilisateurId} | Livre: ${emp.livreId} | Statut: ${emp.statut}`;
        span.style.flex = "1";

        div.appendChild(span);

        // Bouton Retourner
        if(emp.statut === "actif") {
            const btnRetourner = document.createElement("button");
            btnRetourner.textContent = "Retourner";
            btnRetourner.addEventListener("click", () => {
                const res = retournerLivre(emp.id);
                alert(res.message);
                afficherEmprunts();
                afficherLivres();
                sauvegarderLocalStorage();
            });
            div.appendChild(btnRetourner);
        }

        listeEmpruntsDiv.appendChild(div);
    });
}

// ===============================
// 4. INITIALISATION
// ===============================
function initialiserInterface() {
    chargerLocalStorage();
    afficherLivres();
    afficherUtilisateurs();
    afficherEmprunts();
}

window.addEventListener("DOMContentLoaded", initialiserInterface);
