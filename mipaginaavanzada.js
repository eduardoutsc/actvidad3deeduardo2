let minombre = prompt('escrbie tu nombre ');
let hacercademi = prompt('escribe lo que sabes hacer');
let servicios = prompt('escribe tus servicios');
let contactos = prompt('escribe tus contactos ');

document.getElementById("m1").innerHTML 
= "<p> mi nombre es "+minombre+" se hacer "+hacercademi+"</p>"

document.getElementById("m2").innerHTML = "los servicios que ago son "+ servicios+"</p>"

document.getElementById("m3").innerHTML = "mi contacto es "+contactos+"</p>"

if (isValid) {
    const formData = new FormData();
    formData.append("nombre", nombre);
    formData.append("email", email);

    fetch('submit_form.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert("Formulario enviado con éxito.");
        } else {
            alert("Hubo un error.");
        }
    })
    .catch(error => {
        console.error('Error:', error);
    });
}
