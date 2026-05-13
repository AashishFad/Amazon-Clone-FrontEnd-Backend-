const products = [
 {id:1,name:"Clothes",image:"box1_image.jpg",price:999},
 {id:2,name:"Health & Care",image:"box2_image.jpg",price:499},
 {id:3,name:"Furniture",image:"box3_image.jpg",price:2999},
 {id:4,name:"Electronics",image:"box4_image.jpg",price:1999},
 {id:5,name:"Beauty",image:"box5_image.jpg",price:799},
 {id:6,name:"Pet Care",image:"box6_image.jpg",price:599},
 {id:7,name:"Toys",image:"box7_image.jpg",price:699},
 {id:8,name:"Fashion",image:"box8_image.jpg",price:899}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
const container = document.getElementById("products");

function updateCartCount(){
    const count = document.getElementById("cart-count");
    if(count) count.innerText = cart.length;
}

function displayProducts(list){
    if(!container) return;
    container.innerHTML="";
    list.forEach(product=>{
        container.innerHTML += `
        <div class="box">
            <h3>${product.name}</h3>
            <img src="${product.image}">
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        </div>`;
    });
}

function addToCart(id){
    cart.push(id);
    localStorage.setItem("cart",JSON.stringify(cart));
    updateCartCount();
    alert("Item added to cart");
}

const searchBox=document.getElementById("searchBox");
if(searchBox){
searchBox.addEventListener("keyup",()=>{
    const filtered=products.filter(p =>
        p.name.toLowerCase().includes(searchBox.value.toLowerCase())
    );
    displayProducts(filtered);
});
}

displayProducts(products);
updateCartCount();