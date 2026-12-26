let product = [
    {
        id: 1,
        prodName : "Mobile",
        image : "https://m.media-amazon.com/images/I/61Hhrr0bFWL._AC_UF1000,1000_QL80_.jpg",
        price : 40000,
        rating : 4.5,
        color : "White",
        stock : 200,
    },
    {
        id: 2,
        prodName : "Laptop",
        image : "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRqpU6kcMTCjgGMhg3xu6mOwZx2rtAazu2xmAe2zBgLYQ8ppytwk8xPzHWRVcsyAGJc-hBia9d6oncvK5vUfHxo0LdWlOtOboYq47H-dY2BVSGAI_LtWed5saPq03ghipXZLSAXtsY_oA&usqp=CAc",
        price : 60000,
        rating : 4,
        color : "Black",
        stock : 100,
    },
    {
        id: 3,
        prodName : "TV",
        image : "https://png.pngtree.com/png-vector/20250320/ourmid/pngtree-classic-vintage-tv-clipart-old-school-television-png-image_15793935.png" ,
        price : 100000,
        rating : 2.5,
        color : "Brown",
        stock : 50,
    },
    {
        id: 4,
        prodName : "Washing Machnine",
        image : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5ggQF-ny3ce5e4WlQs0YeBkUsQ_GxYMTayooaq48Wrg&s=10",
        price : 25000,
        rating : 3.5,
        color : "Grey",
        stock : 250,
    },
    {
        id: 5,
        prodName : "Ear Buds",
        image : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5xTbo5KR1Gf0FRZpcKSC_4YDLZQ5Iyhmwq3hP4Iclow&s=10",
        price : 5000,
        rating : 4,
        color : "Blue",
        stock : 400,
    },
    {
        id: 6,
        prodName : "Smart Watch",
        image : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShkt-qdVvq7Yxsc6NL43mSvTbeVcq2YmKgujvNlpQYWA&s=10",
        price : 15000,
        rating : 3.8,
        color : "Pink",
        stock : 80,
    },
    {
        id: 7,
        prodName : "Tablet",
        image : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNowjC7ZdhqYMqI5LEDyeYsYgaGxlIjH-Dq5j1f38ajg&s=10",
        price : 10000,
        rating : 2.8,
        color : "Green",
        stock : 100,
    },
    {
        id: 8,
        prodName : "Refrigerator",
        image : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyXOVrM6bM5eDMKy0C_UkT8wUCnAm_A_DynebxesGF8g&s=10",
        price : 60000,
        rating : 4.8,
        color : "Red",
        stock : 180,
    },
    {
        id: 9,
        prodName : "Keyboard",
        image : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr5Dc_FFbrYb08SN4Uwgy7dAwRSzjdvvJRuDH82h2SaA&s=10",
        price : 500,
        rating : 2.5,
        color : "Black",
        stock : 350,
    },
    {
        id: 10,
        prodName : "Speaker",
        image : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD36cSFPwI899GhfdHtRWusBwnvAUMIA86X6PIcgXThA&s=10",
        price : 6000,
        rating : 4,
        color : "",
        stock : 50,
    },
];

let root = document.getElementById("root");

let result = product.map((ele) => {
    return ` 
    <section>
        <h1> ${ele.prodName}</h1>
        <img src="${ele.image}"/>
        <h3> Rating : ${ele.rating}</h3>
        <h3> Rating : ${"⭐".repeat(ele.rating)}</h3>
        <h3> Price : ${ele.price}</h3>
    </section>
    `;
});

root.innerHTML = result;
