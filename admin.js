import {
    auth,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    db,
    storage,
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    updateDoc,
    doc,
    onSnapshot,
    ref,
    uploadBytes,
    getDownloadURL
} from "./firebase.js";


onSnapshot(collection(db, "productos"), (snapshot) => {

    const tablaProductos = document.getElementById("tablaProductos");
    const cantidadProductos = document.getElementById("cantidadProductos");

    tablaProductos.innerHTML = "";

    cantidadProductos.innerText = snapshot.size;

    snapshot.forEach((docu) => {

        const p = docu.data();

        tablaProductos.innerHTML += `
            <tr>
                <td>
                    <img src="${p.imagen}" style="width:60px;height:60px;object-fit:cover;border-radius:8px;">
                </td>
                <td>${p.nombre}</td>
                <td>$${p.precio}</td>
                <td>${p.categoria}</td>
                <td>
                    <button onclick="editarProducto('${docu.id}')">Editar</button>
                    <button onclick="eliminarProducto('${docu.id}')">Eliminar</button>
                </td>
            </tr>
        `;
    });
});
document.addEventListener("DOMContentLoaded", () => {
    iniciarAdmin();
});// ================================
// IMPORTAR FIREBASE
// ================================
async function iniciarAdmin() {
    

// ================================
// VARIABLES
// ================================


const formulario = document.getElementById("productoForm");
const tablaProductos = document.getElementById("tablaProductos");
const tablaPedidos = document.getElementById("tablaPedidos");
const cantidadProductos = document.getElementById("cantidadProductos");
const cantidadPedidos = document.getElementById("cantidadPedidos");

if (!formulario || !tablaProductos) {
    console.log("No es admin.html");
    return;
}


// ================================
// SUBIR IMAGEN
// ================================



// ================================
// AGREGAR PRODUCTO
// ================================
let editando = false;
let idEditar = "";

formulario.addEventListener("submit", async (e) => {

    e.preventDefault();

    if(editando){
        actualizarProducto();
        return;
    }

    const nombre = document.getElementById("nombre").value;

    const precio = Number(document.getElementById("precio").value);

    const categoria = document.getElementById("categoria").value.toLowerCase();

    const descripcion = document.getElementById("descripcion").value;

    

const imagen = document.getElementById("imagen").value;

await addDoc(collection(db,"productos"),{

    nombre,
    precio,
    categoria,
    descripcion,
    imagen

});

    formulario.reset();

    cargarProductos();

    alert("Producto agregado correctamente");

});


// ================================
// CARGAR PRODUCTOS
// ================================

function cargarProductos(){

    onSnapshot(collection(db,"productos"), (snapshot)=>{

        tablaProductos.innerHTML = "";
        cantidadProductos.innerHTML = snapshot.size;

        snapshot.forEach((documento)=>{

            const producto = documento.data();

            tablaProductos.innerHTML += `
                <tr>
                    <td><img src="${producto.imagen}" class="producto-img"></td>
                    <td>${producto.nombre}</td>
                    <td>$${producto.precio}</td>
                    <td>${producto.categoria}</td>
                    <td>
                        <button onclick="editarProducto('${documento.id}')">Editar</button>
                        <button onclick="eliminarProducto('${documento.id}')">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    });
}



// ================================
// INICIAR
// ================================

cargarProductos();
// ================================
// EDITAR PRODUCTO
// ================================

window.editarProducto = async function(id){

    const consulta = await getDocs(collection(db,"productos"));

    consulta.forEach((documento)=>{

        if(documento.id===id){

            const producto=documento.data();

            document.getElementById("nombre").value=producto.nombre;
document.getElementById("imagen").value=producto.imagen || "";
            document.getElementById("precio").value=producto.precio;

            document.getElementById("categoria").value=producto.categoria;

            document.getElementById("descripcion").value=producto.descripcion;

            editando=true;

            idEditar=id;

        }

    });

};



// ================================
// ACTUALIZAR PRODUCTO
// ================================

async function actualizarProducto(){

    const nombre = document.getElementById("nombre").value;
    const precio = Number(document.getElementById("precio").value);
    const categoria = document.getElementById("categoria").value;
    const descripcion = document.getElementById("descripcion").value;
    const imagen = document.getElementById("imagen").value; // ✔ FIX

    await updateDoc(
        doc(db,"productos",idEditar),
        {
            nombre,
            precio,
            categoria,
            descripcion,
            imagen
        }
    );

    editando = false;
    idEditar = "";
    formulario.reset();
    cargarProductos();

    alert("Producto actualizado ✔");
}



// ================================
// ELIMINAR PRODUCTO
// ================================

window.eliminarProducto = async function(id){

    if(!confirm("¿Eliminar este producto?")) return;

    await deleteDoc(

        doc(db,"productos",id)

    );

    cargarProductos();

};



// ================================
// MODIFICAR EL SUBMIT
// ================================






// ================================
// RECARGAR CADA 5 SEGUNDOS
// ================================




// ================================
// MENSAJE
// ================================

console.log("Administrador conectado correctamente.");

// ===================================
// PEDIDOS EN TIEMPO REAL
// ===================================





onSnapshot(collection(db, "pedidos"), (snapshot) => {

    tablaPedidos.innerHTML = "";
    cantidadPedidos.innerHTML = snapshot.size;

    snapshot.forEach((pedidoDoc) => {

        const pedido = pedidoDoc.data();

        tablaPedidos.innerHTML += `
        <tr>
            <td>
                ${pedido.nombre}
                <br>
                <small style="color:gray">
                    ${
                        pedido.items && pedido.items.length > 0
                        ? pedido.items.map(i => `${i.nombre} x${i.cantidad}`).join(", ")
                        : "Sin productos"
                    }
                </small>
            </td>

            <td>${pedido.telefono}</td>
            <td>${pedido.direccion}</td>

            <td>$${pedido.total}</td>

            <td>
                <span class="estado ${pedido.estado}">
                    ${pedido.estado}
                </span>
            </td>

            <td>
                <select onchange="cambiarEstado('${pedidoDoc.id}', this.value)">
                    <option value="pendiente" ${pedido.estado === "pendiente" ? "selected" : ""}>Pendiente</option>
                    <option value="preparando" ${pedido.estado === "preparando" ? "selected" : ""}>Preparando</option>
                    <option value="camino" ${pedido.estado === "camino" ? "selected" : ""}>En camino</option>
                    <option value="entregado" ${pedido.estado === "entregado" ? "selected" : ""}>Entregado</option>
                    <option value="cancelado" ${pedido.estado === "cancelado" ? "selected" : ""}>Cancelado</option>
                </select>
                <button onclick="eliminarPedido('${pedidoDoc.id}')" style="
    background:red;
    color:white;
    border:none;
    padding:5px 10px;
    border-radius:5px;
    cursor:pointer;
    margin-left:5px;">Eliminar</button>
            </td>
        </tr>
        `;
    });
});



// ===================================
// CAMBIAR ESTADO
// ===================================

window.cambiarEstado = async(id,estado)=>{

    await updateDoc(

        doc(db,"pedidos",id),

        {

            estado:estado

        }

    );

};



// ===================================
// CONTAR VENTAS
// ===================================

onSnapshot(collection(db,"pedidos"),(snapshot)=>{

    let totalVentas=0;

    snapshot.forEach((docu)=>{

        const pedido=docu.data();

        totalVentas+=Number(pedido.total);

    });

    const tarjetas=document.querySelectorAll(".card h1");

    if(tarjetas[2]){

        tarjetas[2].innerHTML="$"+totalVentas.toFixed(2);

    }

});



// ===================================
// BUSCADOR PRODUCTOS
// ===================================

let buscador = document.getElementById("buscadorProductos");

if (!buscador) {
    buscador = document.createElement("input");
    buscador.id = "buscadorProductos";

    buscador.placeholder = "Buscar producto...";

    buscador.style.width = "100%";
    buscador.style.padding = "15px";
    buscador.style.marginBottom = "20px";
    buscador.style.borderRadius = "10px";

    const panels = document.querySelectorAll(".panel");

    if (panels.length > 1 && panels[1]) {
        panels[1].insertBefore(buscador, panels[1].children[1]);
    }
}


const cerrar = document.getElementById("cerrarSesion");

if (cerrar && !cerrar.dataset.listener) {
    cerrar.dataset.listener = "true";

    cerrar.addEventListener("click", async () => {
        await signOut(auth);
        window.location.href = "login.html";
    });
}
console.log("Panel administrador listo.");


}



const configuracion = document.querySelectorAll(".sidebar li")[5];

if (configuracion) {
    configuracion.addEventListener("click", () => {
        alert("⚙️ Panel de configuración en construcción");
    });
}
document.querySelectorAll(".sidebar li").forEach(li=>{
    li.addEventListener("click",()=>{
        document.querySelectorAll(".sidebar li")
        .forEach(x=>x.classList.remove("active"));

        li.classList.add("active");
    });
});
onSnapshot(collection(db, "pedidos"), (snapshot) => {

    const tablaPedidos = document.getElementById("tablaPedidos");
    const cantidadPedidos = document.getElementById("cantidadPedidos");

    tablaPedidos.innerHTML = "";
    cantidadPedidos.innerText = snapshot.size;

    snapshot.forEach((docu) => {

        const p = docu.data();

        tablaPedidos.innerHTML += `
            <tr>
                <td>${p.nombre}</td>
                <td>${p.telefono}</td>
                <td>${p.direccion}</td>
                <td>$${p.total}</td>
                <td>${p.estado}</td>
                <td>
                    <select onchange="cambiarEstado('${docu.id}', this.value)">
                        <option value="pendiente">pendiente</option>
                        <option value="preparando">preparando</option>
                        <option value="camino">camino</option>
                        <option value="entregado">entregado</option>
                    </select>
                </td>
            </tr>
        `;
    });
});
window.cambiarEstado = async (id, estado) => {
    await updateDoc(doc(db, "pedidos", id), {
        estado: estado
    });
};
window.eliminarPedido = async (id) => {

    const confirmar = confirm("¿Seguro que quieres eliminar este pedido?");
    
    if (!confirmar) return;

    await deleteDoc(doc(db, "pedidos", id));

    alert("Pedido eliminado ✔");
};