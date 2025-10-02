import { addtocart } from "./addtocart"; 
import { homeQuantityToggle } from "./homeQuantityToggle";

const productcontainer = document.querySelector("#productcontainer");
const producttemplate = document.querySelector("#product-template");



export const showproduct=(products) => {
    if(!products){
        return false;
    } 
 products.forEach(curelement => {
    const{id,name,price,image}=curelement;
    const productclone=document.importNode(producttemplate.content,true);

    productclone.querySelector('.card').setAttribute("id",`card${id}`);
 productclone.querySelector ('.Productname').textContent=name;
 productclone.querySelector('.product-image').src= image;
  productclone.querySelector('.product-image').alt= name;
  productclone.querySelector('.productprice').textContent= `₹${price}`;
 productclone.querySelector('.stockelement').addEventListener('click',(event)=>{
    homeQuantityToggle(event,id);
 });
 productclone.querySelector('.add-to-cart-button').addEventListener('click',(event)=>{
    addtocart(event,id);

 });




productcontainer.append(productclone);
 });
}