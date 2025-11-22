const desconteo = document.getElementById("decrementar")
const conteo = document.getElementById("incrementar")
const numero = document.getElementById("conteo")

let contabilidad = 0;

if (localStorage.getItem("contabilidad") !== null) {
    contabilidad = parseInt( localStorage.getItem("contabilidad") )
    numero.textContent = parseInt( localStorage.getItem("contabilidad") )
}

function conteoUnidades(){
    contabilidad++
    numero.textContent = contabilidad

    localStorage.setItem("contabilidad", contabilidad)
}

function desconteoUnidades(){
      contabilidad--
      numero.textContent = contabilidad
       localStorage.setItem("contabilidad", contabilidad)
}

conteo.addEventListener("click", conteoUnidades)

desconteo.addEventListener("click", desconteoUnidades)