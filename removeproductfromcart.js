import { getcardproductfromLS } from "./getcardproduct";
import { showToast } from "./showToast";
import { updatecartvalue } from "./updatecartvalue";

export const removeproductfromcart = (id) => {
    let cartprod =  getcardproductfromLS();
    cartprod = cartprod.filter((curprod) => curprod.id != id)
        localStorage.setItem("cardprodLS", JSON.stringify(cartprod));
         let removediv = document.getElementById(`card${id}`);
         if(removediv){
            removediv.remove();

            showToast("delete", id);
         }
         updatecartvalue(cartprod);
};