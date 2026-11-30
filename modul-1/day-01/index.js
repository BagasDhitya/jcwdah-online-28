// console.log("Hello World")

// -- Deklarasi variabel (var, let, const)

var globalMessage = "Hello World"
// var globalMessage = "Javascript" --> var mengakibatkan data tertimpa, bisa dideklarasi ulang

let replaceableMessage = "Initial text"
console.log(replaceableMessage)
replaceableMessage = "Updated text"

// let replaceableMessage = "replaceable text" --> let tidak bisa dideklarasi ulang, akan error

const institutionName = "Purwadhika School"
// const institutionName = "Another School" --> const tidak bisa dideklarasikan
// institutionName = "Other School" --> const tidak bisa diupdate

console.log(globalMessage)
console.log(replaceableMessage)
console.log(institutionName)

console.log(" ------------------------------ ")

// Variable naming
const userName = "John Doe" // penamaan variabel menggunakan camelCase, digunakan untuk nama" variabel seperti userName, userPassword, dll.
const total_items = 10 // penamaan variabel menggunakan snake_case, digunakan untuk penamaan tabel di database
const $itemPrice = 5000 // penamaan variabel yang sifatnya currency/nilai uang
const UserPage = "berisi file kode halaman website" // penamaan variabel menggunakan PascalCase, digunakan untuk nama" file yang berisi halaman website

// contoh nama variabel yang tidak valid:

// const 1stPlace = "First" --> angka tidak bisa dipanggil oleh kode
// const user-name = "John" --> karakter "-" hanya diperuntukkan untuk penamaan folder, bukan variabel
// const let = "Reserved"

// NOTES: spasi digantikan "-", karena spasi tidak bisa dibaca oleh komputer

console.log(" ------------------------------ ")

// Tipe data (primitive & non-primitive (collection) )
const languageName = "Javascript" // string
const itemCount = 1 // number
const bigNumber = 900719925474099n // big integer
const isGraduated = true // boolean
const isMarried = false // boolean

const emptyData = null
let unassignedValue

// walaupun isinya sama-sama kosong:
// null -> kondisinya sudah diketahui
// undefined -> kondisinya belum diketahui

console.log(emptyData)
console.log(unassignedValue)

// non primitive (collection): object dan array
const studentProfile = {
    name: "John Doe",
    role: "Student"
} // object -> berisi informasi sebuah benda/orang/dll.

const techStack = ["HTML", "CSS", "Javascript", 2026, true] // array -> berisi daftar tipe data yang bermacam macam

console.log(studentProfile)
console.log(techStack)

// typeof -> untuk mengecek tipe data dari suatu variabel
console.log(typeof languageName)
console.log(typeof itemCount)
console.log(typeof isGraduated)

console.log(" ------------------------------ ")

// Built-In Method (STRING)

// menggabungkan string ada 2 cara: string biasa & backtik
const fullName = "John Doe"
const age = 25

const regularGreeting = "Hi, my name is " + fullName + " and I am " + age + " years old"
const backtikGreeting = `Hi, my name is ${fullName} and I am ${age} years old` // menggunakan backtik, ${} -> template literal

console.log(regularGreeting)
console.log(backtikGreeting)

// menghapus spasi, mengubah huruf kapital/kecil
const rawTitle = " Learn Javascript Basics "
const cleanTitle = rawTitle.trim() // untuk menghapus karakter tertentu, seperti spasi
const lowerTitle = rawTitle.toLowerCase() // untuk menggantikan semua karakter menjadi huruf kecil
const upperTitle = rawTitle.toUpperCase() // untuk menggantikan semua karakter menjadi huruf besar

console.log(rawTitle)
console.log(cleanTitle)
console.log(lowerTitle)
console.log(upperTitle)

console.log(" ------------------------------ ")

// Konversi tipe data & Number Built In Method
const userCount = 123
const userId = "567" // kalau diganti "abc" akan menjadi NaN (Not a Number) ketika dikonversi ke tipe data number

console.log( userCount + " sebelum dikonversi : " + typeof userCount)
const convertedUserCount = String(userCount) // mengkonversi number -> string

console.log( userId + " sebelum dikonversi : " + typeof userId)
const convertedUserId = Number(userId) // mengkonversi string -> number

console.log(convertedUserCount + ", tipe data setelah dikonversi: " + typeof convertedUserCount)
console.log(convertedUserId + ", tipe data setelah dikonversi: " + typeof convertedUserId)

console.log(" ------------------------------ ")

// Tipe data Date
const currentDate = new Date()
const birthDate = new Date("1998-07-21 11:13:00") // disesuaikan menggunakan format YYY-MM-DD (jika ada jam, diikuti di belakangnya)

console.log("Current Date: " + currentDate)
console.log("Birthday Date: " + birthDate)

console.log(" ------------------------------ ")

// Basic Operator Aritmethicc
let firstNumber = 1
let secondNumber = 3

let sum = firstNumber + secondNumber // penjumlahan
let multiplication = firstNumber * secondNumber // perkalian
let division = firstNumber / secondNumber // pembagian
let modulo = firstNumber % secondNumber // sisa hasil bagi
let exponent = firstNumber ** secondNumber // perpangkatan

console.log(sum)
console.log(multiplication)

// Modify in Place
let score = 2
score += 5 // 7 = 2 + 5
score *= 2 // 14 = 7 * 2
score -= 4 // 10 = 14 - 4

console.log(score)

let counterPostfix = 10
let counterPrefix = 10

// -- : decrement
// ++ : increment

// postfix -> ditambahkan di awal, dicetak kemudian
console.log("[POSTFIX] - cetakan awal: ",counterPostfix++)
console.log("[POSTFIX] - cetakan akhir: ",counterPostfix)

// prefix -> ditambahkan di awal, dicetak awal
console.log("[PREFIX] - cetakan awal: ", ++counterPrefix)
console.log("[PREFIX] - cetakan akhir: ",counterPrefix)

console.log(" ------------------------------ ")

// Comparison Operator
// ada 2 jenis operator -> == dan ===

// PERLU DIPERHATIKAN:
// == -> hanya membandingkan nilai
// === -> membandingkan nilai dan tipe 

// ! -> negasi atau lawan nilai
// > -> lebih dari
// < -> kurang dari

const numA = 10
const numB = "10"

console.log(numA == numB) // true, karena nilainya sama sama 10
console.log(numA === numB) // false, karena meskipun nilainya sama, tapi tipe datanya beda

console.log(numA != numB) // false, karena negasi dari numA == numB
console.log(numA !== numB) // true, karena nilainya sama namun tipe datanya beda