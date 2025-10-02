export const homeQuantityToggle=(event,id)=>{
    const currentcardele= document.querySelector(`#card${id}`);
    //console.log(currentcardele);
    const prodquantity=currentcardele.querySelector('.productquantity');
    //console.log(prodquantity);
    let quntity = parseInt(prodquantity.getAttribute("data-quantity")) || 1;
if(event.target.className === "cartincrement"){
    quntity+=1;
}
if(event.target.className === "cartdecrement"){
    if(quntity>0)
        quntity -=1;
}
 prodquantity.innerText = quntity;
 prodquantity.setAttribute("data-quantity",quntity);
 return quntity;
};