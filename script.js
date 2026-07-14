// ======================
// CRIAR O MAPA
// ======================

var map = L.map('map').setView([-3.119, -60.021], 13);

// OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {

    attribution: '&copy; OpenStreetMap',

    maxZoom: 19

}).addTo(map);


// ======================
// MARCADOR DO USUÁRIO
// ======================

var marcador;


// ======================
// BOTÃO GPS
// ======================

document.getElementById("gps").addEventListener("click", function(){

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(function(posicao){

            let latitude = posicao.coords.latitude;

            let longitude = posicao.coords.longitude;

            if(marcador){

                map.removeLayer(marcador);

            }

            marcador = L.marker([latitude, longitude]).addTo(map);

            marcador.bindPopup("📍 Você está aqui").openPopup();

            map.setView([latitude, longitude], 16);

            document.getElementById("mensagem").innerHTML =
            "✅ Localização encontrada com sucesso!";

        }, function(){

            document.getElementById("mensagem").innerHTML =
            "❌ Não foi possível acessar sua localização.";

        });

    }else{

        document.getElementById("mensagem").innerHTML =
        "❌ Seu navegador não suporta GPS.";

    }

});