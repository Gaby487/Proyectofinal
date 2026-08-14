function simularReforestacion() {


    let voluntarios = parseInt(
        document.getElementById("voluntarios").value
    );

    let arboles = parseInt(
        document.getElementById("arboles").value
    );



    if (
        isNaN(voluntarios) ||
        isNaN(arboles) ||
        voluntarios <= 0 ||
        arboles <= 0
    ) {

        alert("Ingresa valores válidos.");

        return;
    }



    let totalArboles = 0;

    let contador = 0;

    let lista = "";



    for (
        let i = 1;
        i <= voluntarios;
        i++
    ) {

        contador++;

        totalArboles += arboles;


        lista +=
            "<div class='voluntario'>" +
            " Voluntario " +
            i +
            " sembró " +
            arboles +
            " árboles." +
            "</div>";

    }



    let promedio = totalArboles / contador;



    document.getElementById(
        "listaSiembra"
    ).innerHTML = lista;



    document.getElementById(
        "totalArboles"
    ).innerHTML =
        " Total de árboles sembrados: <strong>" +
        totalArboles +
        "</strong>";



    document.getElementById(
        "promedioArboles"
    ).innerHTML =
        " Promedio por voluntario: <strong>" +
        promedio.toFixed(2) +
        " árboles</strong>";



    document.getElementById(
        "mensajeEco"
    ).innerHTML =
        " ¡Excelente trabajo! Cada árbol sembrado contribuye " +
        "a un futuro más verde y saludable para Guatemala.";



    document.getElementById(
        "resultadoReforestacion"
    ).style.display = "block";

}