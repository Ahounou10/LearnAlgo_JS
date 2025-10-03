let btn = document.getElementById("btn");
let nbr = document.getElementById("nbr");
let resultat = document.getElementById("resultat");

btn.addEventListener('click', () => {
    if(Number(nbr.value) > 0){
        resultat.textContent="Le nombre "+Number(nbr.value)+" est positif ";
    }
    else if(Number(nbr.value) < 0){
        resultat.textContent="Le nombre "+Number(nbr.value)+" est negatif ";
    }
    else{
        resultat.textContent="Le nombre saisi est nul ";
        
    }

});