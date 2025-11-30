const date = document.querySelector(".date")
const jour = document.querySelector(".jour")
const mois = document.querySelector(".mois")
const année = document.querySelector(".année")

let today = new Date();

const alldays = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const allmonths = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Aout",
    "Septembre", "Octobre", "Novembre", "Decembre"];

date.innerHTML = today.getDate();
jour.innerHTML = alldays[today.getDay()];
mois.innerHTML = allmonths[today.getMonth()];
année.innerHTML = today.getFullYear();