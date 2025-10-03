let nom1 = document.getElementById("nom1");
let mdp1 = document.getElementById("mdp1");
let creerCompteBtn = document.getElementById("creerCompte");
let connexionBtn = document.getElementById("connexion1");
let messageDiv = document.getElementsByClassName("message")[0];
let nom = document.getElementById("nom");
let mdp = document.getElementById("mdp");
let connexion2 = document.getElementById("connexion2");
let bienvenue = document.getElementById("bienvenue");

// tableau pour stocker les comptes (en mémoire seulement)
//let listeComptes = [];
let username, password;

/*let comptes = {
  Nom: username,
  MotDePasse: password
};*/


creerCompteBtn.addEventListener('click', () => {
    username = nom1.value.trim();
    password = mdp1.value.trim(); 
    if (!username || !password) {
        messageDiv.textContent = "Veuillez remplir tous les champs.";
        return;
    } 

    /*comptes = {
        Nom: username,
        MotDePasse: password
    };
    listeComptes.push(comptes);
    alert( JSON.stringify(listeComptes));*/

    localStorage.setItem('username', username);
    localStorage.setItem('password', password);

    messageDiv.textContent = "Compte créé avec succès ! Vous pouvez maintenant vous connecter.";
    messageDiv.style.color = "green";
    nom1.value = '';
    mdp1.value = '';
});

connexionBtn.addEventListener('click', () => {
   if (!username || !password) {
        messageDiv.textContent = "Veuillez créer un compte avant de vous connecter.";
        return;
    }

    document.getElementById("connection").style.display = "block";
    document.getElementById("creationCompte").style.display = "none";
    messageDiv.textContent = "";
});

connexion2.addEventListener('click', () => {
    const username2 = nom.value.trim();
    const password2 = mdp.value.trim(); 
    if (!username2 || !password2) {
        document.getElementsByClassName("message")[1].textContent = "Veuillez remplir tous les champs.";
        return;
    }   
   
    if (username === username2 && password === password2) {
        document.getElementById("connection").style.display = "none";
        bienvenue.style.display = "block";  
        bienvenue.getElementsByTagName("p")[0].textContent = "Bienvenue, " + username + " ! Vous êtes connecté.";
        document.getElementsByClassName("message")[1].textContent = "";
    } else {
        document.getElementsByClassName("message")[1].textContent = "Nom d'utilisateur ou mot de passe incorrect.";    
    }
    nom.value = '';
    mdp.value = '';
}
);
//localStorage.clear();









































/*let nom1 = document.getElementById("nom1");
let mdp1 = document.getElementById("mdp1");
let creerCompteBtn = document.getElementById("creerCompte");
let connexionBtn = document.getElementById("connexion1");
let messageDiv = document.getElementsByClassName("message")[0];
let nom = document.getElementById("nom");
let mdp = document.getElementById("mdp");
let connexion2 = document.getElementById("connexion2");
let bienvenue = document.getElementById("bienvenue");

// utilitaires localStorage pour gérer plusieurs comptes
function getAccounts() {
    const raw = localStorage.getItem('accounts');
    return raw ? JSON.parse(raw) : [];
}

function saveAccounts(accounts) {
    localStorage.setItem('accounts', JSON.stringify(accounts));
}

function addAccount(account) {
    const accounts = getAccounts();
    accounts.push(account);
    saveAccounts(accounts);
}

function findAccountByUsername(username) {
    const accounts = getAccounts();
    return accounts.find(a => a.username === username) || null;
}

// Création de compte : stocker dans localStorage
creerCompteBtn.addEventListener('click', () => {
    const username = nom1.value.trim();
    const password = mdp1.value.trim();
    if (!username || !password) {
        messageDiv.textContent = "Veuillez remplir tous les champs.";
        messageDiv.style.color = "red";
        return;
    }

    // vérifier si l'utilisateur existe déjà
    if (findAccountByUsername(username)) {
        messageDiv.textContent = "Ce nom d'utilisateur existe déjà. Choisissez-en un autre.";
        messageDiv.style.color = "red";
        return;
    }

    // sauvegarde simple (NOTE: mot de passe en clair — pour apprentissage uniquement)
    addAccount({ username, password });

    messageDiv.textContent = "Compte créé avec succès ! Vous pouvez maintenant vous connecter.";
    messageDiv.style.color = "green";
    nom1.value = '';
    mdp1.value = '';
});

// Bouton 'se connecter' (affiche le formulaire de connexion si un compte existe dans localStorage)
connexionBtn.addEventListener('click', () => {
    const accounts = getAccounts();
    if (accounts.length === 0) {
        messageDiv.textContent = "Veuillez créer un compte avant de vous connecter.";
        messageDiv.style.color = "red";
        return;
    }

    document.getElementById("connection").style.display = "block";
    document.getElementById("creationCompte").style.display = "none";
    messageDiv.textContent = "";
});

// Vérification des identifiants depuis localStorage
connexion2.addEventListener('click', () => {
    const username2 = nom.value.trim();
    const password2 = mdp.value.trim();
    const msgConn = document.getElementsByClassName("message")[1];

    if (!username2 || !password2) {
        msgConn.textContent = "Veuillez remplir tous les champs.";
        msgConn.style.color = "red";
        return;
    }

    const account = findAccountByUsername(username2);
    if (!account) {
        msgConn.textContent = "Aucun compte trouvé. Veuillez en créer un d'abord.";
        msgConn.style.color = "red";
        return;
    }

    if (account.username === username2 && account.password === password2) {
        document.getElementById("connection").style.display = "none";
        bienvenue.style.display = "block";
        bienvenue.getElementsByTagName("p")[0].textContent = "Bienvenue, " + account.username + " ! Vous êtes connecté.";
        msgConn.textContent = "";
    } else {
        msgConn.textContent = "Nom d'utilisateur ou mot de passe incorrect.";
        msgConn.style.color = "red";
    }

    nom.value = '';
    mdp.value = '';
});*/


