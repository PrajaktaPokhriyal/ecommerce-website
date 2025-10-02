import { updatecartvalue } from "./updatecartvalue";

export const getcardproductfromLS = () => {
     let cartprod= localStorage.getItem("cardprodLS");
     if(!cartprod){
        return[];
     }
     cartprod= JSON.parse(cartprod);

        updatecartvalue(cartprod);
     
     return cartprod;
}; 