import { fetchquantityfromcartls } from "./fetchquantityfromcartls";
import { getcardproductfromLS } from "./getcardproduct";
import { incredecrement } from "./incredecrement";
import products from "./product.json" assert { type: "json" };
import { removeproductfromcart } from "./removeproductfromcart";
import { updatecartproducttotal } from "./updatecartproducttotal";
let cartprod =  getcardproductfromLS();
let filterprod = products.filter((currprod) => {
    //console.log(currprod.id);
    return cartprod.some((curele) => curele.id === currprod.id );
    
});
console.log(filterprod);
 const cartele= document.querySelector('#productcartcontainer');
  const carteletemp= document.querySelector('#productcarttemplate');
   
  const showcartproducts = () => {
   filterprod.forEach((currprod) => {
    const {id,name,price,image} = currprod;
    let productclone = document.importNode(carteletemp.content, true);

    const lsactualdata = fetchquantityfromcartls(id,price);

    productclone.querySelector("#cardvalue").setAttribute("id",`card${id}`);
    productclone.querySelector(".productname").textContent = name;
    productclone.querySelector(".productimage").src = image;
    productclone.querySelector(".productprice").textContent = lsactualdata.price;
    productclone.querySelector(".productquantity").textContent = lsactualdata.quantity;

     productclone.querySelector(".stockelement").addEventListener("click",(event) => {
        incredecrement(event,id,price);
     });

    productclone.querySelector(".remove-to-cart-button").addEventListener("click",() => removeproductfromcart(id));

    cartele.appendChild(productclone);
   });

  };
  showcartproducts();

  updatecartproducttotal();