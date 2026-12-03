// -- Array
// tipe data non primitive yang berisi kumpulan data

const dailyMenus = ["Nasi Goreng", "Mie Ayam", "Soto", "Gado-gado"]

const morningMenu = dailyMenus[0]
const eveningMenu = dailyMenus[dailyMenus.length - 1]
const totalMenus = dailyMenus.length

console.log("Morning menu: ", morningMenu)
console.log("Evening menu: ", eveningMenu)
console.log("Total menus: ", totalMenus)

console.log(" ----------------------------------- ")

// case : menambahkan array dari depan dan belakang
const groceryList = ["Rice", "Sugar", "Tea"]

// menambahkan data "Minyak" dari depan
groceryList.unshift("Palm Oil")
console.log("Setelah menambahkan data dari depan: ", groceryList)

// menambahkan data "Egg" dari belakang
groceryList.push("Egg")
console.log("Setelah menambahkan data dari belakang: ", groceryList)

// menghilangkan data "Egg"
groceryList.pop()
console.log("Setelah menghapus data dari belakang: ", groceryList)

// menghilangkan data "Palm Oil"
groceryList.shift()
console.log("Setelah menghapus data dari depan: ", groceryList)

console.log(" ----------------------------------- ")

// spread operator [...] -> untuk mengcloning isi dari array suatu data
// tujuannya supaya tidak merusak data original
// berguna untuk kasus seperti: membuat todo list

const fruitPackages = ["Apple", "Guava", "Avocado", "Orange"]
const juicePackages = [...fruitPackages]

console.log(juicePackages.pop())
console.log(fruitPackages)

console.log(" ----------------------------------- ")

// -- For Of Loop
// berguna untuk melooping array yang sudah diketahui batas awal dan akhirnya
// khusus untuk array, tidak efektif kalo digunakan untuk yang lain

const hampersPackage = ["Strawberry", "Blueberry", "Apple", "Peach"]
const carts = []

for(item of hampersPackage){
    if(item === "Apple"){
        carts.push("Apple")
    }
}

console.log("Got apple: ", carts)

// -- Foreach Loop
// cara lain untuk looping array
// bedanya dengan for of, disini menggunakan elemen 'item' (nama bisa disesuaikan)

hampersPackage.forEach((item) => {
    console.log("Hasil dari foreach setiap item: ", item)
})

console.log(" ----------------------------------- ")

// -- Function Statement (Declaration)
// berguna untuk mengumpulkan sebuah instruksi kode yang siap dipanggil

// x dan y disebut sebagai PARAMETER

function sumBetweenNumber(x, y){
    const result = x + y
    return result // return untuk mengembalikan nilai supaya bisa dicetak oleh sistem
}

// nilai 10 dan 5 disebut sebagai ARGUMEN
console.log(sumBetweenNumber(10, 5))
console.log(sumBetweenNumber(10, 10))

// case: Mencetak Sapaan
function greetings(hour){
    let message = ""

    if(hour > 7 && hour <= 12){
        message = "Good Morning"
    } else if (hour > 12 && hour <= 16){
        message = "Good Afternoon"
    } else if (hour > 16 && hour <= 24){
        message = "Good Evening"
    } else {
        message = "Hello"
    }

     return message
}

console.log(greetings(19))
console.log(greetings(2))

// -- Function Statement (Expression)
// function disimpan sebagai variabel biasa

// case: menghitung total belanjaan

const calculateSubtotal = function (quantity, price){
    const result = quantity * price
    return result
}

console.log("Total Belanja: IDR",calculateSubtotal(3, 20000))

// -- Default Parameter
// kita bisa memberikan nilai awal kepada parameter

function multiply(x, y = 2){
    const result = x * y
    return result
}

console.log("Dikali dengan 2 sebagai nilai default: ", multiply(10))
console.log("Apabila y dimodifikasi: ", multiply(10,5))

// -- Rest Parameter
// kita bisa memberikan argumen yang dinamis kepada parameter

function printName(...name){
    const result = name
    return result
}

console.log("Daftar nama: ", printName("John", "Doe", "Bob", "Jane", "Rudi", "Budi"))
console.log(" ----------------------------------- ")

// -- Konsep Mutable dan Immutable
// Mutable: data bisa dimodifikasi dengan cara ditambahkan, diupdate, atau dihapus tanpa mengorbankan data aslinya
const years = [2020, 2021, 2022, 2023, 2024] // variable years bersifat mutable
years.push(2025)

console.log("Setelah ditambahkan 2025: ", years)

// Immutable: data tidak bisa dimodifikasi melainkan hanya diganti
let userAge = 25 // variable userAge bersifat immutable
userAge = 30

console.log("Umur dari user: ", userAge)

console.log(" ----------------------------------- ")

// -- Recusive
// fungsi yang memanggil dirinya sendiri untuk mencapai outputnya

// ==========================================
// 4. Faktorial Rekursif dari Sebuah Bilangan
// ==========================================
function getFactorialRecursive(number) {
  // Kondisi berhenti (base case): 0! dan 1! sama dengan 1
  if (number === 0 || number === 1) {
    return 1;
  }

  // Langkah rekursif: kalikan angka saat ini dengan faktorial angka sebelumnya
  return number * getFactorialRecursive(number - 1);
}

// Contoh pemanggilan (normal & edge cases)
const numFactorial = 4;
console.log(`${numFactorial}! = ${getFactorialRecursive(numFactorial)}`); // 24

console.log("0! =", getFactorialRecursive(0)); // 1 (edge case: 0 faktorial)
console.log("1! =", getFactorialRecursive(1)); // 1 (edge case: 1 faktorial)
console.log("5! =", getFactorialRecursive(5)); // 120

console.log(" ----------------------------------- ")

// -- Arrow Function
// fungsi yang dideklarasikan menggunakan tanda panah () => 

const checkTemperature = (temperature) => {
    const threshold = 37
    let message = ""

    if (temperature > threshold){
        message = "WARNING: Suhu tubuh anda melebihi normal"
    } else {
        message = "Aman"
    }

    return message
}

console.log(checkTemperature(40))