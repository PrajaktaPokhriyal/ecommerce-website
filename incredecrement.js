import { getcardproductfromLS } from "./getcardproduct";
import { updatecartproducttotal } from "./updatecartproducttotal";

export const incredecrement = (event,id,price) => {
   const currentcardele= document.querySelector(`#card${id}`);
    const prodquantity=currentcardele.querySelector('.productquantity');
    const prodprice = currentcardele.querySelector('.productprice');

    let quantity = 1;
    let localStorageprice = 0;





  let arrlocalstorage = getcardproductfromLS();
  let existingprod = arrlocalstorage.find((curprod) => curprod.id === id );

  if (existingprod){
    quantity = existingprod.quantity;
    localStorageprice = existingprod.price;
  }
  else{
    localStorageprice = price;
    price = price;
  }
if(event.target.className === "cartincrement"){
    quantity+=1;
}
if(event.target.className === "cartdecrement"){
    if(quantity>0)
        quantity -=1;
}
 localStorageprice = price*quantity;
localStorageprice= Number(localStorageprice.toFixed(2));
 let updatedcart = {id,quantity,price : localStorageprice};
   updatedcart = arrlocalstorage.map((currprod) =>  {
  return currprod.id == id ? updatedcart : currprod;
  });
  //console.log(updatedcart);
  
    localStorage.setItem("cardprodLS", JSON.stringify(updatedcart));
    prodquantity.innerHTML= quantity;
    prodprice.innerHTML = localStorageprice;

      updatecartproducttotal();
};
