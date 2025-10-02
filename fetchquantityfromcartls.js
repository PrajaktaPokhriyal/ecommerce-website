import { getcardproductfromLS } from "./getcardproduct";

export const fetchquantityfromcartls = (id , price) => {
let cartprod =  getcardproductfromLS();

let existingprod = cartprod.find((curprod) => curprod.id === id);
let quantity = 1;
if (existingprod){
     quantity = existingprod.quantity;
    price = existingprod.price;
}



return{quantity , price};

};