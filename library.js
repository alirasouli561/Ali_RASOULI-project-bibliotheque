// ===================================
// library.js - Système de Gestion de Bibliothèque
// ===================================

// Structure principale de la bibliothèque
export const bibliotheque = {
    livres: [],
    utilisateurs: [],
    emprunts: [],
    prochainIdLivre: 1,
    prochainIdUtilisateur: 1,
    prochainIdEmprunt: 1
};

// ===================================
// 1. GESTION DES LIVRES
// ===================================
export function ajouterLivre(titre, auteur, isbn, annee, genre) {
    if (!titre || !auteur || !isbn || !annee || !genre) {
        return { succes: false, message: "Tous les champs sont obligatoires" };
    }

    const anneeActuelle = new Date().getFullYear();
    if (annee < 1000 || annee > anneeActuelle) {
        return { succes: false, message: "Année invalide" };
    }

    const livreExistant = bibliotheque.livres.find(livre => livre.isbn === isbn);
    if (livreExistant) {
        return { succes: false, message: "Ce livre existe déjà" };
    }

    const nouveauLivre = {
        id: bibliotheque.prochainIdLivre++,
        titre,
        auteur,
        isbn,
        annee,
        genre,
        disponible: true
    };
    
    bibliotheque.livres.push(nouveauLivre);
    return { succes: true, message: "Livre ajouté avec succès", livre: nouveauLivre };
}

export function supprimerLivre(id) {
    const index = bibliotheque.livres.findIndex(l => l.id === id);
    if (index === -1) return { succes: false, message: "Livre non trouvé" };

    // Vérifier si le livre est emprunté
    const empruntActif = bibliotheque.emprunts.find(e => e.livreId === id && e.statut === "actif");
    if (empruntActif) return { succes: false, message: "Impossible de supprimer : livre encore emprunté" };

    bibliotheque.livres.splice(index, 1);
    return { succes: true, message: "Livre supprimé avec succès" };
}

// ===================================
// 2. GESTION DES UTILISATEURS
// ===================================
export function ajouterUtilisateur(nom, email, telephone) {
    if (!email.includes('@') || !email.includes('.')) {
        return { succes: false, message: "Email invalide" };
    }

    const utilisateurExistant = bibliotheque.utilisateurs.find(u => u.email === email);
    if (utilisateurExistant) {
        return { succes: false, message: "Cet utilisateur existe déjà" };
    }

    const nouvelUtilisateur = {
        id: bibliotheque.prochainIdUtilisateur++,
        nom,
        email,
        telephone
    };
    
    bibliotheque.utilisateurs.push(nouvelUtilisateur);
    return { succes: true, message: "Utilisateur ajouté avec succès", utilisateur: nouvelUtilisateur };
}

export function supprimerUtilisateur(id) {
    const index = bibliotheque.utilisateurs.findIndex(u => u.id === id);
    if (index === -1) return { succes: false, message: "Utilisateur non trouvé" };

    // Vérifier si utilisateur a encore un emprunt actif
    const empruntActif = bibliotheque.emprunts.find(e => e.utilisateurId === id && e.statut === "actif");
    if (empruntActif) return { succes: false, message: "Impossible de supprimer : utilisateur a encore un emprunt actif" };

    bibliotheque.utilisateurs.splice(index, 1);
    return { succes: true, message: "Utilisateur supprimé avec succès" };
}

// ===================================
// 3. GESTION DES EMPRUNTS
// ===================================
export function emprunterLivre(utilisateurId, livreId) {
    const utilisateur = bibliotheque.utilisateurs.find(u => u.id === utilisateurId);
    if (!utilisateur) return { succes: false, message: "Utilisateur non trouvé" };

    const livre = bibliotheque.livres.find(l => l.id === livreId);
    if (!livre) return { succes: false, message: "Livre non trouvé" };

    // Vérifier si déjà emprunté par cet utilisateur
    const empruntExistant = bibliotheque.emprunts.find(e => 
        e.utilisateurId === utilisateurId && 
        e.livreId === livreId && 
        e.statut === "actif"
    );
    if (empruntExistant) return { succes: false, message: "L'utilisateur a déjà emprunté ce livre" };

    if (!livre.disponible) return { succes: false, message: "Livre non disponible" };

    // Créer l'emprunt
    const nouvelEmprunt = {
        id: bibliotheque.prochainIdEmprunt++,
        utilisateurId,
        livreId,
        dateEmprunt: new Date().toLocaleDateString(),
        statut: "actif"
    };
    bibliotheque.emprunts.push(nouvelEmprunt);

    // Rendre le livre indisponible
    livre.disponible = false;

    return { succes: true, message: "Livre emprunté avec succès", emprunt: nouvelEmprunt };
}

export function retournerLivre(empruntId) {
    const emprunt = bibliotheque.emprunts.find(e => e.id === empruntId);
    if (!emprunt) return { succes: false, message: "Emprunt non trouvé" };
    if (emprunt.statut === "retourné") return { succes: false, message: "Livre déjà retourné" };

    // Marquer comme retourné
    emprunt.statut = "retourné";

    // Rendre le livre disponible
    const livre = bibliotheque.livres.find(l => l.id === emprunt.livreId);
    if (livre) livre.disponible = true;

    return { succes: true, message: "Livre retourné avec succès" };
}

// ===================================
// 4. RESET & DONNÉES DE TEST
// ===================================
export function resetBibliotheque() {
    bibliotheque.livres = [];
    bibliotheque.utilisateurs = [];
    bibliotheque.emprunts = [];
    bibliotheque.prochainIdLivre = 1;
    bibliotheque.prochainIdUtilisateur = 1;
    bibliotheque.prochainIdEmprunt = 1;
    return { succes: true, message: "Bibliothèque réinitialisée" };
}

export function initialiserDonneesTest() {
    ajouterLivre("Le Petit Prince", "Saint-Exupéry", "1234567890", 1943, "Conte");
    ajouterLivre("1984", "George Orwell", "2345678901", 1949, "Dystopie");
    ajouterUtilisateur("Jean Dupont", "jean.dupont@email.com", "0102030405");
    ajouterUtilisateur("Marie Martin", "marie.martin@email.com", "0607080910");
}
