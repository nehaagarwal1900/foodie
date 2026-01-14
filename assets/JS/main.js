 var swiper = new Swiper(".mySwiper", {
   loop:true,
    navigation: {
        prevEl: "#prev",
        nextEl: "#next",
    },
});

const cartIcon=document.querySelector('.cart-icon');
const cartTab=document.querySelector('.cart-tab');
const closeBtn=document.querySelector('.close-btn');
const cardList=document.querySelector('.card-list');
const cartList=document.querySelector('.cart-list');
const cartTotal=document.querySelector('.cart-total');
const cartValue=document.querySelector('.cart-value');
const mobileMenu=document.querySelector('.mobile-menu');
const bars=document.querySelector('.fa-bars');
const hamburger=document.querySelector('.hamburger');
const item=document.querySelector('.item');

cartIcon.addEventListener("click",()=>{
    cartTab.classList.add('cart-tab-active');
})
closeBtn.addEventListener("click",()=>{
    cartTab.classList.remove('cart-tab-active');
})
hamburger.addEventListener('click',()=>{
    mobileMenu.classList.toggle('mobile-menu-active');
})

hamburger.addEventListener('click',()=>{
    bars.classList.toggle('fa-bars');
})



let productList=[];
let cartProduct=[];

const updateTotal=()=>{
    
    let totalPrice=0;
    let totalQuantity=0;
    
    item.forEach(item=>{
        const quantity=parseInt(item.querySelector('.quantity-value').textContent)
        const price=parseFloat(item.querySelector('.item-total').textContent.replace('$',''));
      
        totalPrice+=price;
        totalQuantity+=quantity;

    })
    cartTotal.textContent=`
    
    $${totalPrice.toFixed(2)};
    `

}

let showCards=()=>{
    productList.forEach(product=>{
        const orderCard=document.createElement('div');
        orderCard.classList.add('order-card');

        orderCard.innerHTML=`
        <div class="card-image">
            <img src="${product.image}">
        </div>
            <h4>${product.name}</h4>
            <h4 class="price">${product.price}</h4>
            <a href="#" class="btn card-btn">Add to Cart</a> 
            `;

            cardList.appendChild(orderCard);
             
            const cardBtn=orderCard.querySelector('.card-btn');
            cardBtn.addEventListener('click',(e)=>{
                e.preventDefault();
                addToCart(product);            
            })        
    });

}

const addToCart=(product)=>{

    const existingProduct=cartProduct.find(item=>{
        item.id===product.id;
        if(existingProduct){
            alert('item already in your cart');
            return;
        }
    cartProduct.push(product);
    })


    let quantity=1;
    let price=parseFloat(product.price.replace('$',''))

    const cartItem=document.createElement('div');
    cartItem.classList.add('item');
    cartItem.innerHTML=`
        <div class="item-image">
             <img src="${product.image}" alt="">
        </div>
        <div class="detail">
            <h4>${product.name}</h4>
            <h4 class="item-total">${product.price}</h4>
         </div>
        <div class="flex">
            <a href="#" class="quantity-btn minus">
             <i class="fa-solid fa-minus"></i>
             </a>
            <h4 class="quantity-value">${quantity}</h4>
                <a href="#" class="quantity-btn plus">
                <i class="fa-solid fa-plus"></i>
                </a>
         </div>
    `;
    cartList.appendChild(cartItem);

    updateTotal();
    
    const quantityValue=cartItem.querySelector('.quantity-value');
    const itemTotal=cartItem.querySelector('.item-total');
    const plusBtn=cartItem.querySelector('.plus');
    const minusBtn=cartItem.querySelector('.minus');

    plusBtn.addEventListener('click',()=>{
        e.preventDefault();
        quantity++;
        quantityValue.textcontent=quantity;
        itemTotal.textContent=`$${(price*quantity).toFixed(2)}`;
        updateTotal();
    })

    minusBtn.addEventListener('click',()=>{
        e.preventDefault();
        if(quantity>1){
                quantity--;
                quantityValue.textcontent=quantity;
                itemTotal.textContent=`$${(price*quantity).toFixed(2)}`;
                
                updateTotal(); 
            }else{
                cartItem.classList.add('slide-out');

                setTimeout(()=>{
                    cartItem.remove();
                cartProduct=cartProduct.filter(item =>item.id!==product.id);
                },300)
                
                updateTotal();
             }
    })
}
const initApp=()=>{
    fetch('assets/product.json').then
    (response=>response.json()).then
    (data=>{
        productList=data;
        showCards();  
    })
    console.log(productList);
}
initApp();