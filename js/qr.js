// ========================================
// CEK LOGIN
// ========================================

async function cekLogin() {

    const { data } = await db.auth.getSession();

    if (!data.session) {

        window.location.href = "login.html";

        return false;
    }

    return true;
}


// ========================================
// AMBIL ID DARI URL
// ========================================

const params =
    new URLSearchParams(window.location.search);

const id = params.get("id");


if (!id) {

    alert("ID pusaka tidak ditemukan.");

    window.location.href = "dashboard.html";
}


// ========================================
// BUAT QR
// ========================================

async function buatQR() {


    // Ambil data pusaka

    const { data, error } = await db
        .from("pusaka")
        .select(`
            *,
            jenis_pusaka(nama)
        `)
        .eq("id", id)
        .single();


    // Cek error sebelum menggunakan data

    if (error) {

        console.error(
            "ERROR LOAD PUSAKA:",
            error
        );

        alert("Data pusaka tidak ditemukan.");

        return;
    }


    // Cek data

    if (!data) {

        alert("Data pusaka tidak ditemukan.");

        return;
    }


    console.log(
        "Data pusaka untuk QR:",
        data
    );


    // ========================================
    // TAMPILKAN INFORMASI
    // ========================================

    document.getElementById("namaPusaka").innerText =
        data.nama ?? "-";


    document.getElementById("kodePusaka").innerText =
        "Kode : " + (data.kode ?? "-");


    document.getElementById("jenisPusaka").innerText =
        "Jenis : " +
        (data.jenis_pusaka?.nama ?? "-");


    // ========================================
    // BUAT URL DETAIL
    // ========================================

    /*
        Menggunakan URL relatif supaya aman
        untuk hosting maupun GitHub Pages.
    */

    const link =
        new URL(
            "detail.html?id=" + data.id,
            window.location.href
        ).href;


    console.log(
        "URL QR:",
        link
    );


    // ========================================
    // BUAT QR CODE
    // ========================================

    const qrContainer =
        document.getElementById("qrcode");


    qrContainer.innerHTML = "";


    new QRCode(
        qrContainer,
        {
            text: link,
            width: 250,
            height: 250
        }
    );


    // ========================================
    // SIMPAN URL QR KE DATABASE
    // ========================================

    const { error: updateError } =
        await db
            .from("pusaka")
            .update({
                qr_code: link
            })
            .eq("id", id);


    if (updateError) {

        console.error(
            "ERROR SIMPAN QR:",
            updateError
        );

        return;
    }


    console.log(
        "QR berhasil dibuat dan disimpan."
    );

}


// ========================================
// INIT
// ========================================

async function init() {

    const loginValid =
        await cekLogin();


    if (!loginValid) {
        return;
    }


    await buatQR();

}


init();