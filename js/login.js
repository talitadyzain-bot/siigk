console.log("login.js aktif");


const loginForm = document.getElementById("loginForm");
const errorMessage = document.getElementById("errorMessage");


loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();


    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;


    const { data, error } = await db.auth.signInWithPassword({

        email,
        password

    });


    if(error){

        console.log(error);

        errorMessage.innerHTML =
        "Email atau password salah";

        return;

    }


    console.log("Login berhasil", data);


    window.location.href = "dashboard.html";


});