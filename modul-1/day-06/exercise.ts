// == Membuat Program untuk Create Transaction

type CartItem = {
  product: Product;
  quantity: number;
};

type TransactionResult = {
  items: CartItem[];
  total: number;
  isCheckedOut: boolean;
};

class Product {
  name: string;
  price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
}

class Transaction {
  total: number;
  products: CartItem[];
  private isCheckedOut: boolean;

  constructor() {
    this.total = 0; // asumsi pertama adalah nilai total selalu 0
    this.products = []; // asumsi pertama adalah keranjang masih kosong
    this.isCheckedOut = false; // asumsi pertama adalah belanjaan belum dicheckout
  }

  // menambahkan barang ke keranjang
  // void -> tipe data yang digunakan apabila function tidak mengembalikan return
  addToCart(product: Product, qty: number): void {
    if (this.isCheckedOut) {
      console.log("Transaksi sudah di-checkout, tidak bisa menambah produk");
      return;
    }

    if (qty <= 0) {
      console.log("Jumlah produk harus lebih dari 0");
      return;
    }

    // Cek apakah produk sudah ada di keranjang
    let foundIndex = -1; // untuk mengecek produk sudah ada atau belum
    for (let i = 0; i < this.products.length; i++) {
      if (this.products[i].product.name === product.name) {
        foundIndex = i;
      }
    }

    // Jika sudah ada, tambah quantity nya; jika belum, masukkan item baru
    if (foundIndex !== -1) {
      this.products[foundIndex].quantity += qty;
    } else {
      this.products.push({
        product: product,
        quantity: qty,
      });
    }

    // Hitung ulang total transaksi
    this.recalculateTotal();
  }

  // menghitung ulang total harga seluruh barang di keranjang
  private recalculateTotal() {
    let sum = 0;

    for (let i = 0; i < this.products.length; i++) {
      const item = this.products[i];
      sum += item.product.price * item.quantity;
    }

    this.total = sum;
  }

  // menampilkan total transaksi
  showTotal() {
    console.log(`Total transaksi saat ini: ${this.total}`);
    return this.total;
  }

  // menyelesaikan transaksi dan mengembalikan data transaksi
  checkout() {
    this.recalculateTotal();
    this.isCheckedOut = true;

    // salin daftar produk agar data hasil checkout aman
    const finalItems: CartItem[] = [];
    for (let i = 0; i < this.products.length; i++) {
      finalItems.push({
        product: this.products[i].product?.name,
        quantity: this.products[i].quantity,
      });
    }

    const result: TransactionResult = {
      items: finalItems,
      total: this.total,
      isCheckedOut: this.isCheckedOut,
    };

    console.log("Checkout berhasil");
    return result;
  }
}

// -- contoh penggunaan
const apple = new Product("Apple", 5000);
const milk = new Product("Milk", 15000);

const myTransaction = new Transaction();
myTransaction.addToCart(apple, 3); // 3 x 5000 = 15000
myTransaction.addToCart(milk, 2); // 2 x 15000 = 30000
myTransaction.addToCart(apple, 1); // tambah 1 apple lagi

myTransaction.showTotal(); // menampilkan jumlah harga keseluruhan

const receipt = myTransaction.checkout();
console.log(receipt);
