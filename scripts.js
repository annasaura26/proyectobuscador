
let selectorOpciones = document.getElementById('selector');
let lista = document.getElementById('listado');
let mensajeInput = document.getElementById('input');
let botonBuscar = document.getElementById('boton');

let archivo = 'peliculas.json';

selectorOpciones.addEventListener('change', cambiarArchivo);
mensajeInput.addEventListener('keydown', verificarInput);
botonBuscar.addEventListener('click', buscar);

function cambiarArchivo(){
    archivo = selectorOpciones.value;
}

function mensajeModo(){
    alert("El archivo de búsqueda es " + selectorOpciones.value);
}

function verificarInput(evento){
    if((evento.keyCode < 65 || evento.keyCode > 90 ) && evento.keyCode != 32 && evento.keyCode != 8){
        evento.preventDefault(); 

    }
}

function buscar(){
    lista.innerHTML = "";

    fetch(archivo)
    .then(res => res.json())
    .then(function(salida){
        for(let item of salida.data){
            if(item.nombre.toUpperCase().startsWith(mensajeInput.value.toUpperCase()) ){

                let p = document.createElement('p');
                p.id = item.nombre;
                p.innerHTML = item.sinopsis;
                p.style.display = "none";

                let li = document.createElement('li');
                li.innerHTML = item.nombre;

                li.addEventListener('mouseover', () => {
                    p.style.display = 'block';
                });

                li.addEventListener('mouseout', () => {
                    p.style.display = 'none';
                });
                
                li.appendChild(p);
                lista.appendChild(li);
            }
        }
    })
    .catch(function(error) {
        console.log(error);
    })
}
