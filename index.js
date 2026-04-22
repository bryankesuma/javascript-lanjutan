const mahasiswa = {
    npm : "2428240059",
    nama : "NATHANAEL BRYAN KESUMA"
}

console.log(mahasiswa)
console.log(mahasiswa.npm)
console.log(mahasiswa.nama)

const hobi = ["Berenang", "Makan", "Tidur", "Main Game", "Bela Diri", 1, true]
console.log(hobi);
console.log(hobi[0]); //berenang
console.log(hobi[1]); //makan
console.log(hobi[2]); //tidur
console.log(hobi[3]); //main game
console.log(hobi[4]); //bela diri

const data = [
    {
        nama : "Nathanael BryanK Kesuma",
        npm : "2428240059",
        list_nilai : [
            "A+",
            "A",
            "B+",
            "B",
            "C",
            "D",
            "E"
        ]
    },
    {
        nama : "David Ricardo Lim",
        npm : "2428240049",
        list_nilai : [
            "A+",
            "A",
            "B+"
        ]
    }
]

console.log(data[0].npm);
console.log(data[0].list_nilai);
console.log(data[1].npm);
console.log(data[1].list_nilai);

//DOM

const heroElement = document.getElementById("hero-element")
const subheroElement = document.getElementById("subhero-element")
const clickSaya = document.getElementById('click-saya')

console.log(heroElement);
console.log(subheroElement);

heroElement.innerText = "hello"
subheroElement.innerHTML = "<i>CSS</i>"
clickSaya.addEventListener("click", () => {
    heroElement.innerText = "Belajar JavaScript"
})

//------------
// LocalStorage

const formMahasiswa = document.getElementById("form-mahasiswa")

formMahasiswa.addEventListener("submit", (event) => {
    event.preventDefault()

    const form = new FormData(formMahasiswa)
    const data = Object.fromEntries(form)

    console.log(data);

    localStorage.setItem("mahasiswa_data", JSON.stringify(data))
})
