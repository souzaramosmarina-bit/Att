
let contador = 0;

const btnMais = document.getElementById("mais");
const btnMenos = document.getElementById("menos");
const spanContador = document.getElementById("contador");

spanContador.textContent = contador;

btnMais.addEventListener("click", function () {
    contador++;
    spanContador.textContent = contador;
});

btnMenos.addEventListener("click", function () {
    if (contador > 0) {
        contador--;
    } else {
        alert("O contador já está em zero!");
    }
    spanContador.textContent = contador;
});



const campo = document.getElementById("campo");
const area = document.getElementById("area");

campo.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();

        if (campo.value.trim() !== "") {
            let p = document.createElement("p");
            p.textContent = campo.value;

            area.appendChild(p);

            campo.value = "";
        }
    }
});




function adicionarLista() {
    const tipo = document.getElementById("tipoLista").value;
    const lista = document.createElement(tipo);

    for (let i = 1; i <= 3; i++) {
        let item = document.createElement("li");
        item.textContent = "Item " + i;
        lista.appendChild(item);
    }

    area.appendChild(lista);
}

const contadorCaracteres = document.createElement("p");
contadorCaracteres.innerHTML = 'Caracteres: <span id="cont">0</span>';
document.body.insertBefore(contadorCaracteres, document.body.children[6]);

const spanChar = document.getElementById("cont");

campo.addEventListener("input", function () {
    let texto = campo.value.replace(/\s/g, "");
    spanChar.textContent = texto.length;
});


function resetar() {
    contador = 0;
    spanContador.textContent = contador;

    area.innerHTML = "";
    campo.value = "";
    spanChar.textContent = 0;
}