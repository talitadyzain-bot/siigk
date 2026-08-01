let semuaPusaka = [];

console.log("index.js berhasil dimuat");


async function loadKoleksi() {


    const { data, error } = await db
        .from("pusaka")
        .select(`
            *,
            jenis_pusaka(nama)
        `);


    console.log(data);
    console.log(error);


    if(error){

        console.log(error);
        return;

    }


    semuaPusaka = data;


    tampilkanKoleksi(data);


    loadFilterJenis();

}




function tampilkanKoleksi(data){


    const container = document.getElementById("koleksiContainer");

if(!container){
    return;
}

    container.innerHTML = "";


    data.forEach(item => {


        container.innerHTML += `

        <div class="col-lg-4">


            <div class="card keris-card h-100">


                <img
                src="${item.foto || 'assets/images/default-keris.png'}"
                class="card-img-top"
                alt="${item.nama}">


                <div class="card-body d-flex flex-column">


                    <h5>${item.nama}</h5>


                    <p>
                    <strong>Kode:</strong>
                    ${item.kode}
                    </p>


                    <p>
                    <strong>Jenis:</strong>
                    ${item.jenis_pusaka?.nama ?? "-"}
                    </p>


                    <a href="detail.html?id=${item.id}"
                    class="btn btn-dark mt-auto">

                    Lihat Detail

                    </a>


                </div>


            </div>


        </div>

        `;


    });


}




async function loadFilterJenis(){


    const {data,error}=await db
    .from("jenis_pusaka")
    .select("*");


    if(error){

        console.log(error);
        return;

    }

    if(data.length === 0){

    container.innerHTML = `
        <p class="text-center">
        Belum ada data pusaka.
        </p>
    `;

    return;

}


    const select =
    document.getElementById("filterJenis");


    data.forEach(item=>{


        select.innerHTML += `

        <option value="${item.id}">
        ${item.nama}
        </option>

        `;


    });


}




document
.getElementById("searchPusaka")
.addEventListener("input", filterData);



document
.getElementById("filterJenis")
.addEventListener("change", filterData);




function filterData(){


    const keyword =
    document
    .getElementById("searchPusaka")
    .value
    .toLowerCase();



    const jenis =
    document
    .getElementById("filterJenis")
    .value;



    const hasil =
    semuaPusaka.filter(item=>{


        const cocokNama =
        item.nama
        .toLowerCase()
        .includes(keyword);



        const cocokJenis =
        jenis === ""
        ||
        item.jenis_id === jenis;



        return cocokNama && cocokJenis;


    });



    tampilkanKoleksi(hasil);


}



loadKoleksi();