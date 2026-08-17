const mayusculas = ["ABCDEFGHIJKLMNOPQRSTUVWXYZ"];
const minusculas = ["abcdefghijklmnopqrstuvwxyz"];
const numeros = ["1234567890"];
const caracteresE = ["!·$%&/()=?¿*|@#~¬{[]},.-;:_"];

function generarConstrasenha() {
    // Se crea un array de las opciones seleccionadas y una contraseña vacia
    let activo = [];
    let contrasenha = "";
    // Se instancian los valores de los checkbox y la longitud
    let longitud = document.getElementById("longitud").value;
    let mayusA = document.getElementById("mayusculas").checked;
    let minusA = document.getElementById("minusculas").checked;
    let numA = document.getElementById("numeros").checked;
    let caracteresA = document.getElementById("caracteresE").checked;
    //Corrobora el estado on y off de cada opcion para concatenarla o no al activo
    if (mayusA) {
        activo += mayusculas;
    }
    if (minusA) {
        activo += minusculas;
    }
    if (numA) {
        activo += numeros;
    }
    if (caracteresA){
        activo += caracteresE;
    }
    // Si la longitud ingresada es menor o igual a 0 saldrá un alert
    if (longitud<=0) {
        alert("Debes ingresar una longitud valida");
    }
    //Si no ingresa ni una opcion saldrá un alert y no generara ni una contraseña
    if (!caracteresA & !numA & !minusA & !mayusA ){
        alert("Debes seleccionar al menos una opcion");
    } else {
        for (let i = 0; i < longitud; i++){
        let indiceR = Math.floor(Math.random() * activo.length);
        contrasenha += activo [indiceR];

        }
        document.getElementById("resultado").value = contrasenha;
    }     
};


