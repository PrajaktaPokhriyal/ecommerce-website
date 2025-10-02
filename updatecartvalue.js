const cartvalue = document.querySelector("#cartvalue");
export const updatecartvalue = (cartprod) => {
  return (cartvalue.innerHTML = `<i class="fa-solid fa-cart-shopping"> ${cartprod.length}</i>`);
};
