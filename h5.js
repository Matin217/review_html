document.querySelector('#zoek_form').addEventListener('submit', async function (event) {
    event.preventDefault();

    let zoekterm = document.querySelector('#zoekterm').value.trim().toLowerCase();
    let html = "";

    let response = await fetch("https://pokeapi.co/api/v2/pokemon/" + encodeURIComponent(zoekterm));

    if (response.ok) {
        let api = await response.json();
        let types = api.types.map(function (t) {
            return t.type.name;
        });

        html += "<div class='kaart'>";
        html += "<h2>" + api.name + "</h2>";
        html += "<img src='" + api.sprites.front_default + "' alt='" + api.name + "'>";

        html += "<p>Lengte: " + api.height + "</p>";
        html += "<p>Gewicht: " + api.weight + "</p>";

        html += "<h3>Stats:</h3>";
        html += "<ul>";
        api.stats.forEach(function (s) {
            html += "<li>" + s.stat.name + ": " + s.base_stat + "</li>";
        });
        html += "</ul>";

        html += "</div>";
    }

    if (html === "") {
        html = "<p>Niets gevonden.</p>";
    }

    document.querySelector('#resultaten').innerHTML = html;
});

console.log("Hallo, Node.js werkt als een zonnetje!");