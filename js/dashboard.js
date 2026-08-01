async function cekLogin() {

    const { data } = await db.auth.getSession();


    if (!data.session) {

        window.location.href = "login.html";

    }

}


cekLogin();

async function logout(){

    const { error } = await db.auth.signOut();


    if(error){

        console.log(error);
        return;

    }


    window.location.href = "login.html";

}

async function loadStatistik(){

    const { data, error } = await db
    .from("pusaka")
    .select("*");


    if(error){
        console.error(error);
        return;
    }


    // Total seluruh pusaka
    document.getElementById("totalPusaka").innerText =
    data.length;



    // Hitung jenis pusaka yang digunakan saja
    const jenisUnik = [
        ...new Set(
            data.map(item => item.jenis_id)
            .filter(Boolean)
        )
    ];


    document.getElementById("totalJenis").innerText =
    jenisUnik.length;



    // QR aktif
    const qrAktif = data.filter(
        item => item.qr_code
    );


    document.getElementById("totalQR").innerText =
    qrAktif.length;

}


loadStatistik();



async function loadPusaka() {

    const { data, error } = await db
    .from("pusaka")
    .select(`
        *,
        jenis_pusaka(nama)
    `);


    if(error){
        console.error(error);
        return;
    }


    console.log(data);


    let html = "";


    data.forEach(item => {

    html += `
    <tr>

        <td>${item.kode}</td>

        <td>${item.nama}</td>

        <td>${item.jenis_pusaka?.nama ?? "-"}</td>

        <td>${item.tahun ?? "-"}</td>


        <td>

            <a href="detail.html?id=${item.id}"
            class="btn btn-info btn-sm">
                Detail
            </a>


            <a href="edit.html?id=${item.id}"
            class="btn btn-warning btn-sm">
                Edit
            </a>


            <button
            onclick="hapusPusaka('${item.id}')"
            class="btn btn-danger btn-sm">
                Hapus
            </button>


            <a href="qr.html?id=${item.id}"
            class="btn btn-dark btn-sm">
                QR
            </a>

        </td>

    </tr>
    `;

    });


    document.getElementById("tablePusaka").innerHTML = html;

}


loadPusaka();

async function hapusPusaka(id){

    const yakin = confirm(
        "Apakah yakin ingin menghapus data pusaka ini?"
    );


    if(!yakin){
        return;
    }


    const { error } = await db
        .from("pusaka")
        .delete()
        .eq("id", id);



    if(error){

        console.error(error);

        alert("Gagal menghapus data");

        return;

    }


    alert("Data berhasil dihapus");


    loadPusaka();
    loadStatistik();

}