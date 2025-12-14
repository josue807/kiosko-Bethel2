const formulario = document.getElementById("formulario");
const totalSpan = document.getElementById("total");

// Precios
const precios = {
    pizza: 10,
    hamburguesa: 8,
    cocacola: 2,
    agua: 1,
    helado: 3
};

// Actualizar total cada vez que cambie un input
const inputs = ["pizza","hamburguesa","cocacola","agua","helado"];
inputs.forEach(id => {
    document.getElementById(id).addEventListener("input", calcularTotal);
});

function calcularTotal() {
    let total = 0;
    inputs.forEach(id => {
        const cantidad = parseInt(document.getElementById(id).value) || 0;
        total += cantidad * precios[id];
    });
    totalSpan.textContent = total;
}

// URL de tu Apps Script
const url = "https://script.google.com/macros/s/AKfycbwE3v4G7t_LNLc_4A0zuXt1TipMV7l_Hhbk51jGGBeLm4b-mFvSmuit55v0Mmyb76E/exec";

formulario.addEventListener("submit", function(e){
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;

    // Crear resumen del pedido
    let pedido = "";
    inputs.forEach(id => {
        const cantidad = parseInt(document.getElementById(id).value) || 0;
        if(cantidad > 0){
            pedido += `${id}: ${cantidad}, `;
        }
    });

    const total = totalSpan.textContent;
    const fecha = new Date();

    // Crear objeto FormData para enviar
    const data = new FormData();
    data.append("nombre", nombre);
    data.append("pedido", pedido);
    data.append("total", total);
    data.append("fecha", fecha);

    fetch(url, {
        method: "POST",
        body: data
    })
    .then(response => response.text())
    .then(result => {
        alert("Pedido enviado correctamente!");
        formulario.reset();
        totalSpan.textContent = 0;
    })
    .catch(error => {
        alert("Error al enviar el pedido");
        console.error(error);
    });
});
