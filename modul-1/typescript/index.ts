// -- Primitve Types (string, number, boolean)

const customerName: string = "Rina";
const coffePrice: number = 22000;
const isPaid: boolean = true;

// Type inference: Typescript otomatis menebak deliveryFee bertipe number dari nilai 10000
let deliveryFee = 10000;
deliveryFee = 12000; // valid karena sama-sama number
// deliveryFee = "duabelasribu"; // ts akan mengeluarkan error (Type 'string' is not assignable to type 'number') karena tidak match

// Type annotation: Typescript dapat mendefenisikan dua atau lebih tipe data dalam sebuah variabel
let promoCode: string | null = null;
promoCode = "HEMAT20"; // valid, karena promoCode bisa berisi string atau null

// Type annotation: belum ada nilai saat dideklarasikan tapi tipenya sudah dikunci
let pickupLocation: string;
pickupLocation = "South Jakarta";
// pickupLocation = 12345 -> akan error karena sudah dikunci dari awal

// -- ANY vs UNKNOWN
// ANY: mematikan fungsi utama Typescript alias mengembalikan variabel jadi bebas (TIDAK DISARANKAN)
let legacyDriverNote: any = "Ring the bell";
legacyDriverNote = 404; // Typescript tetap mengizinkan walau tipe datanya berubah

// UNKNOWN: tipe data dari Typescript yang akan otomatis mengecek tipe data terlebih dahulu sebelum dibaca program
let scannerPayload: unknown = "ORDER-9981";

console.log("Customer Name: ", customerName);
console.log("Coffe Price: ", coffePrice);
console.log("Apakah sudah Bayar? ", isPaid ? "Sudah" : "Belum");

console.log(" ==================================== ");

// -- Non-Primitive Types (Array)

// Type inference: Typescript membaca tipe string yang berjenis Array
const groceryList: string[] = ["Rice", "Milk", "Eggs"];

// Type annotation: wajib ditulis saat Array masih kosong
const snackPrices: number[] = [];
snackPrices.push(15000);
snackPrices.push(20000);
// snackPrices.push("30000") -> jika dicetak akan error, karena snackPrices dari awal sudah ditetapkan sebagai number

console.log("Daftar harga Snack: ", snackPrices);

// -- Union Array
// Array yang tiap elemennya boleh dicampur tipe datanya
const washProduct: (string | number)[] = [
  "Sunlight",
  1197,
  "Untuk cuci piring",
];

console.log("Deskripsi produk Kebersihan: ", washProduct);

console.log(" ==================================== ");

// -- Literal Types
type OrderStatus = "pending" | "paid" | "cancelled";
type VoucherInput = string | number;

// -- Function, Parameter Opsional (?)
// voucherCode? -> artinya parameter voucherCode tidak wajib diisi (opsional)
function printOrderSummary(
  customerName: string,
  total: number,
  status: OrderStatus,
  voucherCode?: VoucherInput,
) {
  let formattedVoucher = "No voucher";

  if (typeof voucherCode === "string") {
    formattedVoucher = voucherCode.toUpperCase();
  } else if (typeof voucherCode === "number") {
    formattedVoucher = `VCH-${voucherCode}`;
  }

  return {
    customerName: customerName,
    total: total,
    status: status,
    voucherCode: formattedVoucher,
  };
}

console.log(printOrderSummary("Budi", 20000, "paid", 12345));

// console.log(printOrderSummary("Budi", 20000, "completed", 12345)); -> akan error, karena completed tidak ada di OrderStatus
