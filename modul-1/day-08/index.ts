// == Synchronous (Berurutan)

// Ketika kode program harus dijalankan sesuai urutan
// Kelemahan: saat ada salah satu baris program yang tidak jalan, maka berentetan dan berdampak dengan yang di bawahnya

const firstCustomerOrder: string = "Customer 1: Iced Americano";
const secondCustomerOrder: string = "Customer 2: Croissant";
const thirdCustomerOrder: string = "Customer 3: Matcha Latte";

function processOrderSynchronous(orderLabel: string) {
  return `Done: ${orderLabel}`;
}

// console.log(processOrderSynchronous(firstCustomerOrder));
// console.log(processOrderSynchronous(secondCustomerOrder));
// console.log(processOrderSynchronous(thirdCustomerOrder));

// console.log(" -------------------------------------- ");

// == Asynchronous (Dijalankan berdasarkan Execution Time)
// Kode dijalankan sesuai dengan waktu eksekusinya siapa yang lebih cepat

const onePersonOrder: string = "Martabak";
const twoPersonOrder: string = "Terang Bulan";

function processFood(item: string, timer: number) {
  setTimeout(() => {
    console.log(`Processing ... ${item}`);
  }, timer);
}

// processFood(twoPersonOrder, 2000); // -> butuh waktu 2000ms = 2 detik
// processFood(onePersonOrder, 5000); // -> butuh waktu 5000ms = 5 detik
// console.log("Silahkan menunggu ..."); // -> butuh waktu 0ms = 0 detik - INI DULUAN yang dijalankan

// const thirdPersonOrder: string = "Seblak";
// const fourthPersonOrder: string = "Cireng";

// processFood(fourthPersonOrder, 5000);
// processFood(onePersonOrder, 2500);
// processFood(twoPersonOrder, 8000);
// processFood(thirdPersonOrder, 5000);

// == Callback
// Callback akan mengembalikan fungsi lain sebagai argumen bagi parameter fungsi utama

const laundryItemName: string = "Winter Jacket";
const laundryFee: number = 30000;

type NotifyStatus = (summaryText: string) => string;

function finishLaundry(
  itemName: string,
  fee: number,
  onCompleted: NotifyStatus,
) {
  const message: string = `Laundry ready: ${itemName}, fee Rp${fee}`;

  // memanggil callback dan mengembalikan hasilnya
  return onCompleted(message);
}

function buildLaundryNotification(summaryText: string) {
  return `Notification sent -> ${summaryText}`;
}

// console.log(
//   finishLaundry(laundryItemName, laundryFee, buildLaundryNotification),
// );

// contoh callback [SALAH]: pemesanan makanan online

// function orderFood(
//   item: string,
//   timer: number,
//   onStatus: (status: string, food: string) => string,
// ) {
//   console.log("Makanan sedang dimasak ...");
//   setTimeout(() => {
//     const message = "Makanan sudah ready, siap untuk diantarkan";
//     return onStatus(message, item);
//   }, timer);
// }

// function deliverFood(summarize: string) {
//   return `Sedang mengantarkan pesanan: ${summarize}`;
// }

// console.log(orderFood("Mie Gacoan", 5000, deliverFood));

// contoh callback [BENAR]: pemesanan makanan online

function orderFood(
  item: string,
  timer: number,
  onStatus: (status: string) => string,
): void {
  console.log("Makanan sedang dimasak ...");

  setTimeout(() => {
    const message = `${item} sudah ready, siap untuk diantarkan`;
    const deliveryInfo = onStatus(message);
    console.log(deliveryInfo);
  }, timer);
}

function deliverFood(statusMessage: string): string {
  return `Sedang mengantarkan pesanan: ${statusMessage}`;
}

// orderFood("Mie Gacoan", 5000, deliverFood);

// == PROMISE
// Promise -> sebuah objek yang merepresentasikan sebuah kejadian sukses atau gagal

function lotteryRunner(count: number): Promise<string> {
  const randomNumber: number = count;
  const gachaNumber = Math.ceil(Math.random() * 7);
  console.log("gacha: ", gachaNumber);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (randomNumber > gachaNumber) {
        resolve("WIN");
      } else {
        reject("LOSE");
      }
    }, 5000);
  });
}

// lotteryRunner(3)
//   .then((message) => console.log("When Success: ", message)) // merepresentasikan kejadian Sukses
//   .catch((message) => console.log("When Failed: ", message)); // merepresentasikan kejadian Gagal

// contoh promise: Mengecek Jaringan Sinyal masuk ke Kategori Jelek atau Bagus

function checkConnection() {
  const pingLatency = Math.ceil(Math.random() * 15); // simulasi naik-turun PING
  console.log("Informasi PING: ", pingLatency);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (pingLatency > 8) {
        reject("Kualitas Jaringan Sedang Jelek");
      } else {
        resolve("Kualitas Jaringan Sedang Bagus");
      }
    }, 3000);
  });
}

// checkConnection()
//   .then((status) => console.log("Status Jaringan: ", status))
//   .catch((status) => console.log("Status Jaringan: ", status))
//   .finally(() => console.log("Pengecekan koneksi selesai ... "));

// == ASYNCHRONOUS/AWAIT
// Sebuah metode untuk menghandle beberapa promise sekaligus, supaya tidak menimpa satu sama lain

function displayFood(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const msg = "Scrolling makanan untuk melihat-lihat ...";
      console.log(msg);
      resolve(msg);
    }, 6000);
  });
}

function orderPersonFood(): Promise<string> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Memesan salah satu makanan ...");
      // Simulasi gagal saat memesan (misal: stok habis / jaringan terputus)
      reject(new Error("Stok makanan habis saat memesan"));
    }, 3000);
  });
}

function checkoutFood(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const msg = "Membayar pesanan ...";
      console.log(msg);
      resolve(msg);
    }, 4000);
  });
}

async function foodProcessOrder() {
  try {
    const display = await displayFood();
    const order = await orderPersonFood();
    const checkout = await checkoutFood(); // checkout tidak akan pernah dieksekusi ketika Order gagal

    return {
      display,
      order,
      checkout,
    };
  } catch (error) {
    console.error(
      "Error: Terjadi Kesalahan sewaktu melakukan pemesanan makanan",
      error,
    );
  }
}

foodProcessOrder();
