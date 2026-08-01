async function cekLogin(){

    const { data } = await db.auth.getSession();

    if(!data.session){

        window.location.href = "login.html";

    }

}


cekLogin();



// ===============================
// LOAD JENIS PUSAKA
// ===============================

async function loadJenis(){

    const { data, error } = await db
        .from("jenis_pusaka")
        .select("id, nama");


    if(error){

        console.error(error);
        return;

    }


    const select = document.getElementById("jenis");


    select.innerHTML = `
        <option value="">
            Pilih Jenis
        </option>
    `;


    data.forEach(jenis => {

        select.innerHTML += `

            <option value="${jenis.id}">
                ${jenis.nama}
            </option>

        `;

    });

}


loadJenis();




// ===============================
// TAMBAH DATA PUSAKA
// ===============================


document
.getElementById("formPusaka")
.addEventListener("submit", async function(e){


    e.preventDefault();



    const fileFoto = document
    .getElementById("foto")
    .files[0];


    let urlFoto = null;



    // ===============================
    // UPLOAD FOTO
    // ===============================

    if(fileFoto){


        const namaFile = 
        Date.now() + "-" + fileFoto.name;



        const { error: uploadError } = await db.storage
            .from("pusaka")
            .upload(namaFile, fileFoto);



        if(uploadError){

            console.error(uploadError);

            alert(uploadError.message);

            return;

        }



        const { data: urlData } = db.storage
            .from("pusaka")
            .getPublicUrl(namaFile);



        urlFoto = urlData.publicUrl;


    }




    // ===============================
    // DATA YANG DISIMPAN
    // ===============================


    const dataPusaka = {


        kode:
        document.getElementById("kode").value,


        nama:
        document.getElementById("nama").value,


        jenis_id:
        document.getElementById("jenis").value,


        dapur:
        document.getElementById("dapur").value,


        tahun:
        document.getElementById("tahun").value,


        empu:
        document.getElementById("empu").value,


        pamor:
        document.getElementById("pamor").value,


        luk:
        document.getElementById("luk").value,


        warangka:
        document.getElementById("warangka").value,


        bahan:
        document.getElementById("bahan").value,


        sejarah:
        document.getElementById("sejarah").value,


        filosofi:
        document.getElementById("filosofi").value,


        makna:
        document.getElementById("makna").value,


        catatan:
        document.getElementById("catatan").value,


        foto:
        urlFoto


    };



    console.log("Data dikirim:", dataPusaka);





    // ===============================
    // INSERT SUPABASE
    // ===============================


    const { error } = await db
        .from("pusaka")
        .insert([
            dataPusaka
        ]);



    if(error){


        console.error(
            "ERROR SUPABASE:",
            error
        );


        alert(error.message);

        return;


    }




    alert(
        "Data pusaka berhasil ditambahkan"
    );



    window.location.href =
    "dashboard.html";



});