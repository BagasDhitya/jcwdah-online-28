// zip code tidak didefinisikan, maka tidak ketahuan kalo sebenernya zip code itu nggak pernah ada
// sehingga zip code menghasilkan undefined tanpa error pencegahan

const billOrder = {
  id: "ORD-123",
  name: "Budi",
  address: {
    street: "Jalan Merah Putih",
  },
};

console.log("Mengambil data zip code: ", billOrder.address.zipCode);
