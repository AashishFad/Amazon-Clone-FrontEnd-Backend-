let cartItems = JSON.parse(localStorage.getItem("cart")) || [];
const cartContainer = document.getElementById("cart-items");

function displayCart(){
    cartContainer.innerHTML="";
    let total=0;

    cartItems.forEach((id,index)=>{
        const product = products.find(p=>p.id===id);
        total+=product.price;

        cartContainer.innerHTML+=`
        <div class="box">
            <h3>${product.name}</h3>
            <img src="${product.image}">
            <p>₹${product.price}</p>
            <button onclick="removeItem(${index})">Remove</button>
        </div>`;
    });

    document.getElementById("total-price").innerText=total;
}

function removeItem(index){
    cartItems.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cartItems));
    displayCart();
}

displayCart();