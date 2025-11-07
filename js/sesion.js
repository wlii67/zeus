const usuarios = [
    {user: 'aldair', password: '123'},
    {user: 'maria', password: '222'},
];
function inicioSesion(){
    //prevenir el envio del formulario si se llama 
    // desde un sudmit
    if(event)event.preventDefault();

    let usu = document.getElementById('usu').value;
    let pass = document.getElementById('pass').value;

    let verifica = !!usuarios.find(u=>u.user == usu
                    && u.password== pass);
    if(verifica==true){
        alert("Usuario correcto..!!");
        window.location.href = "pages/inicio.html";
    }
    else{
        alert("Usiario o password incorrectos...!!");
    }
}