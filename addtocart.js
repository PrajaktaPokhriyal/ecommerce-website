import { getcardproductfromLS } from "./getcardproduct";
import { showToast } from "./showToast";
import { updatecartvalue } from "./updatecartvalue";

getcardproductfromLS();

export const addtocart = (event, id) => {
  let arrlocalstorage = getcardproductfromLS();

  const currentele = document.querySelector(`#card${id}`);
  if (!currentele) {
    console.warn("Product card not found for id:", id);
    return;
  }

  let quantity = currentele.querySelector(".productquantity").innerText;
  let price = currentele.querySelector(".productprice").innerText;

  quantity = Number(quantity);
  price = Number(price.replace("₹", ""));

  let total = quantity * price;

  let existingprod = arrlocalstorage.find((currprod) => Number(currprod.id) === Number(id));

  if (existingprod && quantity>1){
    quantity= Number(existingprod.quantity) + Number(quantity);
     total = quantity * price;
let updatedcart = {id,quantity,price : total};
   updatedcart = arrlocalstorage.map((currprod) =>  {
  return currprod.id == id ? updatedcart : currprod;
  });
  console.log(updatedcart);
  
    localStorage.setItem("cardprodLS", JSON.stringify(updatedcart));
    showToast("add", id);

} 
  if (existingprod) {
    //alert("Product already in cart!");
    return;
  }

  arrlocalstorage.push({ id, quantity, price: total });
  localStorage.setItem("cardprodLS", JSON.stringify(arrlocalstorage));
  updatecartvalue(arrlocalstorage);
  console.log("Cart updated:", arrlocalstorage);
  showToast("add", id);
};
