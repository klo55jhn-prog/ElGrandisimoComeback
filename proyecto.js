actualizarSesion();
cargarCoches();
actualizarPantalla();

function navegar(id) {
    if (window.event) {
        window.event.preventDefault();
    }
    var paginas = ['sec-inicio', 'sec-garaje', 'sec-servicios', 'sec-confirmacion'];
    for(var i=0; i < paginas.length; i++) {
        document.getElementById(paginas[i]).style.display = 'none';
    }
    document.getElementById(id).style.display = 'block';
}

function login() {
    var nombre = document.getElementById('user-name').value;
    if(nombre !== "") {
        localStorage.setItem('usuario', nombre);
        actualizarSesion();
    }
}

function logout() {
    localStorage.removeItem('usuario');
    actualizarSesion();
}

function actualizarSesion() {
    var user = localStorage.getItem('usuario');
    if(user) {
        document.getElementById('saludo').innerHTML = "Hola, " + user;
        document.getElementById('zona-entrada').style.display = "none";
        document.getElementById('zona-usuario').style.display = "block";
    } else {
        document.getElementById('zona-entrada').style.display = "block";
        document.getElementById('zona-usuario').style.display = "none";
    }
}

function cargarCoches() {
    fetch('https://parallelum.com.br/fipe/api/v1/carros/marcas')
        .then(function(respuesta) {
            return respuesta.json(); 
        })
        .then(function(datos) {
            var lista = datos.slice(0, 10);
            var htmlStr = "";
            for(var i=0; i<lista.length; i++) {
                htmlStr += "<div class='coche'>" +
                           "<h3>" + lista[i].nome + "</h3>" +
                           "<button class='btn-detalle' onclick=\"cargarModelos('"+lista[i].codigo+"', '"+lista[i].nome+"')\">Ver Modelos</button>" +
                           "</div>";
            }
            document.getElementById('lista-coches').innerHTML = htmlStr;
        });
}

window.cargarModelos = function(codigoMarca, nombreMarca) {
    fetch('https://parallelum.com.br/fipe/api/v1/carros/marcas/' + codigoMarca + '/modelos')
        .then(function(res) {
            return res.json();
        })
        .then(function(datos) {
            var modelo = datos.modelos[0].nome;
            var nombreCompleto = nombreMarca + " " + modelo;
            
            localStorage.setItem('cocheSel', nombreCompleto);
            actualizarPantalla();
            window.alert("Has seleccionado: " + nombreCompleto);
            navegar('sec-garaje');
        });
};

function finalizarCompra() {
    var cocheActual = localStorage.getItem('cocheSel');
    if(cocheActual) {
        window.alert("Confirmando pedido de su " + cocheActual + "...");
        navegar('sec-confirmacion');
        document.getElementById('resumen-pedido').style.display = 'none';
    } else {
        window.alert("Primero debes elegir un coche en el catálogo.");
    }
}

function guardarAjustes() {
    localStorage.setItem('color', document.getElementById('color-coche').value);
    localStorage.setItem('extra', document.getElementById('extra-coche').value);
    actualizarPantalla();
    window.alert("Configuración guardada.");
}

function eliminarDelGaraje() {
    if(confirm("¿Deseas borrar el coche del garaje?")) {
        localStorage.removeItem('cocheSel');
        localStorage.removeItem('color');
        localStorage.removeItem('extra');
        actualizarPantalla();
    }
}

function confirmarServicios() {
    localStorage.setItem('s1', document.getElementById('check-mantenimiento').checked);
    localStorage.setItem('s2', document.getElementById('check-seguro').checked);
    actualizarPantalla();
    window.alert("Servicios actualizados.");
}

function actualizarPantalla() {
    var coche = localStorage.getItem('cocheSel');

    if (coche) {
        document.getElementById('coche-nombre').innerHTML = coche;
        document.getElementById('info-pedido').innerHTML = "Pedido: <strong>" + coche + "</strong>";
    } else {
        document.getElementById('coche-nombre').innerHTML = "Ninguno";
        document.getElementById('info-pedido').innerHTML = "No hay selección.";
    }
    
    if (localStorage.getItem('color')) {
        document.getElementById('color-coche').value = localStorage.getItem('color');
    }

    if (localStorage.getItem('extra')) {
        document.getElementById('extra-coche').value = localStorage.getItem('extra');
    }

    var s1 = (localStorage.getItem('s1') === 'true');
    var s2 = (localStorage.getItem('s2') === 'true');

    document.getElementById('check-mantenimiento').checked = s1;
    document.getElementById('check-seguro').checked = s2;

    var txt = "";
    if (s1) {
        txt = txt + "Mant. VIP ";
    }
    if (s2) {
        txt = txt + "Seguro Todo Riesgo";
    }
    
    document.getElementById('info-servicios').innerHTML = txt;
}