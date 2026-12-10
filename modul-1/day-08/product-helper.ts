// menggunakan module import untuk mengambil data store.json
import { data } from "./dummy/store.json";

export function display() {
  const result = data;
  return result;
}

console.log(display());

// mengambil properti title dari store.json
// gunakan map untuk mengembalikan array baru dari hasil pemetaannya
// jangan gunakan forEach, karena dia tidak mengembalikan array baru

// const extractTitle = data.forEach((item) => item.title);
// console.log("Isi barang dari store: ", extractTitle); // akan jadi undefined

interface Products {
  id: number;
  title: string;
  price: number;
  stock: number;
}

const extractTitle = data.map((item: Products) => {
  if (item.title === "") {
    return {
      id: item.id,
      title: "Item Empty",
      price: item.price,
      stock: item.stock,
    };
  } else {
    return item;
  }
});

console.log("Isi barang dari store: ", extractTitle);
