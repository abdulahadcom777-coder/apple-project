let products = document.querySelector(".products")
let AllProduct = []

function renderer(arr) {
    products.innerHTML = ""
    arr.forEach((item) => {
        let box = document.createElement("div")
        box.classList.add("product")
        box.innerHTML = `

        <div class="product-imgbox">
            <img src="${item.thumbnail}" loading="lazy" class="product-img" alt="">
        </div>
        <div class="product-body">
            <h2>${item.title.slice(0, 14)}</h2>
            <p>${item.description.slice(0, 40)} <a href="#" style="color: blue;">More...</a></p>
        </div>
        <div class="product-pricebox">
            <b>${item.price}$</b>
        </div>
        <div class="product-btnbox">
            <button class="buy cart">Buy Now</button>
            <button class="cart">Add to cart</button>
        </div>
      `
        products.appendChild(box)
    })
}



document.querySelector(".search-btn").addEventListener("click", () => {
    let input = document.querySelector(".search").value.toLowerCase()

    let newProduct = AllProduct.filter(item =>
        item.title.toLowerCase().includes(input)
    )

    renderer(newProduct)
})


document.querySelector(".toPrice").addEventListener("click", () => {
    let newData = [...AllProduct].sort((a, b) => b.price - a.price)
    renderer(newData)
})

document.querySelector(".a-to-z").addEventListener("click", () => {
    let newData = [...AllProduct].sort((a, b) =>
        a.title.localeCompare(b.title)
    );

    products.innerHTML = "";
    renderer(newData);
});



function getAllProduct() {
    fetch("https://dummyjson.com/products?limit=10000")
        .then(res => res.json())
        .then(data => {
            AllProduct = data.products
            renderer(AllProduct)
        })
}

getAllProduct()

let savedProducts = localStorage.getItem("products")
function showProductLength(number) {
    let sanoq = document.querySelector(".number")
    if (number > 0) {
        sanoq.innerHTML = number
    }
    else {
        sanoq.innerHTML = 0
    }
}
showProductLength()
let notif = document.querySelector(".notif")

function showNotif(id) {
    notif.style.display = "flex"
    console.log(id)
    setTimeout(() => {
        notif.style.display = "none"
    }, 3000)
}



