function registrarSolicitud(){

    const nombre =
    document.getElementById("nombre").value.trim();

    const ci =
    document.getElementById("ci").value.trim();

    const correo =
    document.getElementById("correo").value.trim();

    const celular =
    document.getElementById("celular").value.trim();

    const tipo =
    document.getElementById("tipo").value.trim();

    const descripcion =
    document.getElementById("descripcion").value.trim();

    if(
        nombre === "" ||
        ci === "" ||
        correo === "" ||
        celular === "" ||
        tipo === "" ||
        descripcion === ""
    ){

        alert("Complete todos los campos");

        return;
    }

    const numeroSolicitud =
    "SOL-" + Date.now();

    const datos = {

        numeroSolicitud,
        nombre,
        ci,
        correo,
        celular,
        tipo,
        descripcion,
        fecha:new Date().toLocaleString()

    };

    // URL APPS SCRIPT
    const url =
    "https://script.google.com/macros/s/AKfycbyDbwtbXEdPkks5Urj-H-NAkK2n2nnZ5yeTHJmP5KGAeQ2hF_Fsr67YL1rKe-IEEz7-/exec";

    fetch(url,{

        method:"POST",

        headers:{
            "Content-Type":"text/plain;charset=utf-8"
        },

        body:JSON.stringify(datos)

    })

    .then(response => response.text())

    .then(data => {

        document.getElementById("mensaje").innerHTML = `

            <div class="success">

                ✅ Solicitud registrada correctamente

                <br><br>

                <a 
                href="https://wa.me/591${celular}?text=Hola%20${nombre},%20tu%20solicitud%20web%20fue%20registrada%20correctamente."
                target="_blank"
                class="btnWhatsapp"
                >

                    Enviar WhatsApp

                </a>

            </div>

        `;

    })

    .catch(error => {

        console.error(error);

        alert("Error al registrar");

    });

}