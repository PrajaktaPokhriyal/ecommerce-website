import { getcardproductfromLS } from "./getcardproduct";

export const updatecartproducttotal = () => {
   let productsubtotal = document.querySelector(".productsubtotal");
   let productfinaltotal = document.querySelector(".productfinaltotal");
   let arrlocalstorage = getcardproductfromLS();
   let Initialvalue = 0;
   let totalprice = arrlocalstorage.reduce((accum,curele )=> {
    let prodprice = parseInt(curele.price) || 0;
    return accum + prodprice;
 },Initialvalue);
 //console.log(totalprice);
 productsubtotal.textContent = `₹${totalprice}`;
 productfinaltotal .textContent =  `₹${totalprice + 10}`; 
 //return totalprice + 10; 
};