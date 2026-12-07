document.querySelector('#box1').style.backgroundColor = 'green'
document.querySelector('#box2').style.backgroundColor = '#FAAB54'
document.querySelector('#box3').style.backgroundColor = '#3498db'
document.querySelector('#box4').style.backgroundColor = "#2ecc71"
document.querySelector('#box1').addEventListener('click', function () {
    document.querySelector('#box2').style.backgroundColor = 'purple'
});
document.querySelector('#box2').addEventListener('click',function (){
    document.querySelector('#box1').style.backgroundColor = 'yellow'
});

let gebruiker = {
    "naam": "Magmal",
    "leeftijd": 44,
    "werk": "docent",
    "hobbys": [
        "Koffie drinken",
        "Les geven",
        "Opdrachten bedenken"
    ],
    "haalt_graag_koffie": false
};
document.querySelector('#box1').addEventListener('click', function (){
    document.querySelector('#box1').innerHTML = "<h1>" + gebruiker.naam + "</h1><p>" + gebruiker.leeftijd + "jaar, werkt als " + gebruiker.werk + "</p>";
});
document.querySelector('#box2').addEventListener('click', function (){
    let hobbylijst = "";
    gebruiker.hobbys.forEach(function (hobby){
        hobbylijst = hobbylijst + "<p>" +hobby+ "</p>";
    });
    document.querySelector('#box2').innerHTML = "hobby's van " + gebruiker.naam + "</h1>" + hobbylijst;
});

fetch('https://pokeapi.co/api/v2/').then(function (responser){
    console.log('het werkt')
})
document.addEventListener('submit',async function(event){
    event.preventDefault();
})

document.querySelector('#box1').addEventListener('click', async function (){
    let response = await fetch("https://pokeapi.co/api/v2/pokemon/4");
    let data = await response.json();
    document.querySelector('#box2').innerHTML = `<img src="${data.sprites.front_shiny}"></img>`
});