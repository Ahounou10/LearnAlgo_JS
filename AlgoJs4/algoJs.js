let inpu = document.getElementById('nbr');
let buton = document.getElementById('verifier');
let gene = document.getElementById('generer');
let message = document.getElementById('msg');
let resultat = document.getElementById('resultat');
let essais = 0;
let maxEssais = 5;
let alleatoire;
    

gene.addEventListener('click', function() {
    alleatoire = Math.floor(Math.random() * 20) + 1;
    console.log(alleatoire); 
    message.textContent = 'Un nombre entre 1 et 20 a été généré. Vous avez ' + maxEssais + ' essais pour le deviner.';
    essais = 0;
    resultat.textContent = '';
    inpu.value = '';
});

inpu.addEventListener('focus', function() {
    inpu.value = '';
    resultat.textContent = '';
    message.textContent = 'Entrez votre supposition et cliquez sur "Vérifier".';
});    

buton.addEventListener('click', function() {
    essais++;
    if (alleatoire === undefined) {
        resultat.textContent = 'Vous devez générer un nombre avant de vérifier.';
        resultat.style.color = 'red';
        return;
    }
    const valeur = Number(inpu.value.trim());

    if (isNaN(valeur) || valeur < 1 || valeur > 20) {
        resultat.textContent = 'Veuillez entrer un nombre valide entre 1 et 20.';
        resultat.style.color = 'red';
        return;
    }

    if (valeur === alleatoire) {
        resultat.textContent = 'Bravo ! Vous avez trouvé le nombre ' + alleatoire + '.';
        resultat.style.color = 'green';
    } else if (valeur < alleatoire) {
        resultat.textContent = 'Trop petit réessaye !';
        resultat.style.color = 'orange';
        resultat.textContent += ' \n Vous avez ' + (maxEssais - essais) + ' essais restants.';
        console.log(essais);
    } else {
        resultat.textContent = 'Trop grand réessaye !';
        resultat.style.color = 'orange';
        resultat.textContent += ' \n Vous avez ' + (maxEssais - essais) + ' essais restants.';
        console.log(essais);
    }
   


    if (essais === maxEssais) {
        resultat.textContent = 'Désolé, vous avez épuisé vos essais. Le nombre était : ' + alleatoire;
    }

});