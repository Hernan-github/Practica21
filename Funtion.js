    function obtenerValores() {
        let n1 = parseFloat(document.getElementById("num1").value);
        let n2 = parseFloat(document.getElementById("num2").value);
        return [n1, n2];
    }

    function sumar() {
        let [n1, n2] = obtenerValores();
        document.getElementById("resultado").textContent = n1 + n2;
    }

    function restar() {
        let [n1, n2] = obtenerValores();
        document.getElementById("resultado").textContent = n1 - n2;
    }

    function multiplicar() {
        let [n1, n2] = obtenerValores();
        document.getElementById("resultado").textContent = n1 * n2;
    }

    function dividir() {
        let [n1, n2] = obtenerValores();
        if (n2 === 0) {
            document.getElementById("resultado").textContent = "Error: no se puede dividir entre 0";
        } else {
            document.getElementById("resultado").textContent = n1 / n2;
        }
    }

    function potencia(){
        let [n1, n2] = obtenerValores();
        document.getElementById("resultado").textContent = Math.pow(n1, n2);
    }

    function limpiar(){
        document.getElementById("resultado").textContent = 0;
    }

    