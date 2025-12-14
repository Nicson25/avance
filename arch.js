document.addEventListener("DOMContentLoaded", () => {

    const frasesBienvenida = [
        "¿Qué se te antoja disfrutar hoy?",
        "Elige tu sabor del día",
        "¿Con qué quieres consentirte ahora?",
        "Tu antojo, a un clic de distancia",
        "Haz que tu día sepa mejor",
        "Descubre lo que hará feliz tu paladar",
        "Sabores listos para ti", 
        "¿Qué delicia quieres probar hoy?"
    ];

    const frasesCategorias = [
        "Haz que tu día sepa mejor",
        "Descubre lo que hará feliz tu paladar",
        "Sabores listos para ti", 
        "¿Qué delicia quieres probar hoy?",
        "¿Qué se te antoja disfrutar hoy?",
        "Elige tu sabor del día",
        "¿Con qué quieres consentirte ahora?",
        "Tu antojo, a un clic de distancia",
    ];

    const btn = document.getElementById("menuBtn");
    const menu = document.getElementById("menu");
    const header = document.querySelector(".header");

    // ===== Frases de bienvenida =====
    if(btn){
        function fraseBienvenida(){
            btn.style.transition = "opacity 0.5s";
            btn.style.opacity = 0;
            setTimeout(()=>{
                const index = Math.floor(Math.random() * frasesBienvenida.length);
                btn.textContent = frasesBienvenida[index];
                btn.style.opacity = 1;
            }, 500);
        }
        fraseBienvenida();
        setInterval(fraseBienvenida, 3000);
    }

    // ===== Función para iniciar frases de categorías =====
    function iniciarFrasesCategorias(){
        const fraseDiv = document.getElementById("frase");
        if(!fraseDiv) return; // si no existe, no hacer nada

        fraseDiv.style.opacity = 1;
        fraseDiv.style.transition = "opacity 0.5s";

        function cambiarFrase(){
            fraseDiv.style.opacity = 0;
            setTimeout(()=>{
                const index = Math.floor(Math.random() * frasesCategorias.length);
                fraseDiv.textContent = frasesCategorias[index];
                fraseDiv.style.opacity = 1;
            }, 500);
        }

        cambiarFrase(); // primera frase
        setInterval(cambiarFrase, 3000);
    }
    //mostrar login/registro
    const openlogin =document.getElementById("openlogin");
    const openRegister =document.getElementById("openRegister");
    const loginBox =document.getElementById("loginDropdown");
    const registerBox =document.getElementById("registerDropdown");
    const dropdown = document.querySelector(".dropdown");
    const dropdownContent = document.querySelector(".dropdown-content");
    if (btningresar && dropdownContent) {
        btningresar.addEventListener("click", (e)=>{
            e.preventDefault();
            e.stopPropagation();
            //cerrar login y registro sin estan abiertos
            loginBox.style.display ="none"
            registerBox.style.display="none";
            //alterar menu ingresar
            dropdownContent.style.display = dropdownContent.style.display==="block"? "none":"block";
        });
        
    }

    // ===== Función para mostrar menú =====
    function abrirMenu(){
        header.classList.add("hide");
        menu.style.display = "block";
        loginBox.style.display ="none";
        registerBox.style.display ="none";
        iniciarFrasesCategorias(); // solo cambia frases en el div existente
    }

    // Si ya abrió el menú antes
    if(sessionStorage.getItem("menuAbierto") === "true"){
        abrirMenu();
    }

    // Evento del botón
    if(btn){
        btn.addEventListener("click", (e)=>{
            e.preventDefault();
            sessionStorage.setItem("menuAbierto","true");
            abrirMenu();
        });
        
    }

    // confirma clicleable los botones
    if (openlogin && openRegister) {
        openlogin.addEventListener("click", (e)=>{
            e.preventDefault();
            e.stopPropagation();
            registerBox.style.display ="none";
            loginBox.style.display ="flex";
        });
        openRegister.addEventListener("click", (e)=>{
            e.preventDefault();
            e.stopPropagation();
            loginBox.style.display ="none";
            registerBox.style.display ="flex";
        });
    }
    //contenido
    if (dropdownContent) {
        dropdownContent.addEventListener("click", (e)=>{
            e.stopPropagation();
        })
    }
    // parte de validavion de inicio sesion
    const loginUser = document.getElementById("loginUser");
    const loginpass = document.getElementById("loginpass");
    const btnlogin =document.getElementById("btn-login");
    const loginerror = document.getElementById("loginerror");
    // co
    if (btnlogin) {
        btnlogin.addEventListener("click", ()=>{
            const user =loginUser.value.trim();
            const pass = loginpass.value.trim();
            // para recordar o guardar
            const savedUser = localStorage.getItem("usuario");
            const savedpass = localStorage.getItem ("password");

            if (user === savedUser && pass === savedpass) {
                loginerror.style.color = "green"
                loginerror.textContent = "Hola, Bienvenido"           
            }else{
                loginerror.textContent ="Revisar Usuario O Contraseña Incorrectos E Intentalo De Nuevo";
            }
        });
    }
    //parte de validacion de registro
    const reguser =document.getElementById("reguser");
    const regpass = document.getElementById("regpass");
    const regpass2 = document.getElementById ("regpass2");
    const btnregister =document.getElementById ("btnregister");
    const registererror =document.getElementById("registererror");
    if (btnregister) {
        btnregister.addEventListener("click", ()=>{
            const user = reguser.value.trim();
            const pass2 = regpass2.value.trim();
            const pass =regpass.value.trim();
            // campos obligatorios a llenar
            if (!user || !pass || !pass) {
                registererror.textContent = "Es Obligatorio";
                return;
            }
            //cantidad de caracteres de la conseña
            if (pass.length < 6) {
                registererror.textContent = "Minimo 6 Caracteres";
                return;                
            }
            //verificar iguales contraseñas
            if (pass !== pass2) {
                registererror.textContent="No Coinciden";
                return
            }
            localStorage.setItem("usuario", user);
            localStorage.setItem("password",pass);
            registererror.style.color = "green";
            registererror.textContent = "Registro Completo";
        })
    }
        // para ocultar a hacer click fuera
        document.addEventListener("click", ()=>{
            dropdownContent.style.display="none";
            loginBox.style.display ="none";
            registerBox.style.display ="none";
        });
                    //evita que se cierre al hacer click dentro
    loginBox.addEventListener("click", (e) => e.stopPropagation());
    registerBox.addEventListener("click", (e) => e.stopPropagation());
});

