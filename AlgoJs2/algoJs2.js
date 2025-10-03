let annee = document.getElementById("année");
let btn = document.getElementById("btn");
let resultat = document.getElementById("resultat");

btn.addEventListener('click', () => {
    // convertir une seule fois et valider
    const year = Number(annee.value && annee.value.trim());
    /*if (!Number.isFinite(year) || !Number.isInteger(year)) {
        resultat.textContent = "Veuillez entrer une année valide.";
        return;
    }*/

    // règle : divisible par 400 OU (divisible par 4 ET pas divisible par 100)
    if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)){
        resultat.textContent = "L'année " + year + " est bissextile.";
    }
    else {
        resultat.textContent = "L'année " + year + " n'est pas bissextile.";
    }
});

