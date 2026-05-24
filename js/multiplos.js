
const  botonMultiplo = document.getElementById("multiplos");


  const multiplos = (e) => {

         cajaRESULTADO = document.getElementById("resultado");

        let numeUNO = parseInt(document.getElementById("dividendo").value);
        let numeDOS = parseInt(document.getElementById("divisor").value);
       
if (numeDOS < 2 || numeDOS > 7) {
        cajaRESULTADO.innerText = "Error: El divisor debe estar comprendido entre 2 y 7.";
    } 
    else {
        // 3. Lógica de múltiplos usando el operador de módulo (%)
        if (numeUNO % numeDOS === 0) {
            cajaRESULTADO.innerText = "El número " + numeUNO + " es múltiplo de " + numeDOS;
        } else {
            cajaRESULTADO.innerText = "El número " + numeUNO + " NO es múltiplo de " + numeDOS;
        }
    }



}


botonMultiplo.addEventListener("click",multiplos);