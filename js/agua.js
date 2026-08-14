function calcularAgua() {


    let personas = parseFloat(
        document.getElementById("personas").value
    );

    let litros = parseFloat(
        document.getElementById("litros").value
    );



    if (
        isNaN(personas) ||
        isNaN(litros) ||
        personas <= 0 ||
        litros < 0
    ) {

        alert("Por favor, ingresa datos válidos.");

        return;
    }



    let consumoDiario = personas * litros;

    let consumoSemanal = consumoDiario * 7;

    let consumoMensual = consumoDiario * 30;



    document.getElementById("diario").innerHTML =
        " Consumo diario total: <strong>" +
        consumoDiario.toFixed(2) +
        " litros</strong>";


    document.getElementById("semanal").innerHTML =
        "Consumo semanal: <strong>" +
        consumoSemanal.toFixed(2) +
        " litros</strong>";


    document.getElementById("mensual").innerHTML =
        " Consumo mensual: <strong>" +
        consumoMensual.toFixed(2) +
        " litros</strong>";



    let recomendacion = "";

    if (litros <= 100) {

        recomendacion =
            "Excelente. El consumo por persona está dentro de un nivel responsable.";

    } else if (litros <= 150) {

        recomendacion =
            " El consumo es moderado. Intenta reducir el desperdicio de agua.";

    } else {

        recomendacion =
            " El consumo es elevado. Se recomienda implementar medidas para ahorrar agua.";

    }


    document.getElementById("recomendacion").innerHTML =
        recomendacion;



    document.getElementById("resultadoAgua").style.display = "block";

}