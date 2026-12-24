

const ProductContainer = document.getElementById("container");


const CategoryButtons = document.querySelectorAll("[data-category]");
const BrandButtons = document.querySelectorAll("[data-brand]");

let selectedCategory = "All";
let selectedBrand = "All";


CategoryButtons.forEach(button => {

    button.addEventListener("click", function () {

        selectedCategory = this.dataset.category;

        FilterProduct();

    });

});
BrandButtons.forEach(button => {

    button.addEventListener("click", function () {

        selectedBrand= this.dataset.brand;

        FilterProduct();

    });

});

let card = "";
function DisplayProduct(products) {

    ProductContainer.innerHTML = "";

    products.forEach(product => {

        card = `
            <div class="rounded-2xl overflow-hidden shadow-lg bg-white">

                <!-- Product Image -->
                <div class="overflow-hidden h-[350px]">

                    <img
                        class="w-full h-full object-cover hover:scale-110 duration-500"
                        src="${product.img}"
                        alt="${product.name}"
                    >

                </div>

                <!-- Product Information -->
                <div class="p-5">

                    <div class="flex justify-between items-center">

                        <h2 class="text-xl font-bold">
                            ${product.name}
                        </h2>

                        <span class="bg-red-500 text-white px-3 py-1 rounded-lg text-sm">
                            -${product.discount}%
                        </span>

                    </div>

                    <div class="gap-4 mt-2 flex">
                    <p class=" text-gray-500">
                        ${product.brand}
                    </p>

                    <p class="text-sm text-blue-600 font-semibold">
                        ${product.category}
                    </p>
                    </div>
    

                    <div class="mt-3">
                        <span class="text-xl font-bold text-red-600">
                            $${product.price.toLocaleString()}
                        </span>

                        <span class="line-through text-gray-400 ml-2">
                            $${product.originalPrice.toLocaleString()}
                        </span>
                    </div>

                    <div class="mt-3 text-yellow-500">
                        ★★★★★
                        <span class="text-gray-500 text-sm">
                            ${product.rating} (${product.review} reviews)
                        </span>
                    </div>

                    <button
                        class="w-full bg-black text-white py-3 rounded-lg mt-4 hover:bg-red-600 duration-300"
                        onclick="AddToCart(${product.id})"
                    >
                        Add To Cart
                    </button>

                </div>

            </div>
        `;

        ProductContainer.innerHTML += card;

    });

}


function FilterProduct() {
    const selectCategory = selectedCategory;
    const selectBrand = selectedBrand;



    const filterProduct = Products.filter((product) => {

        const Category =
            selectCategory === "All" ||
            product.category === selectCategory;

        const Brand =
            selectBrand === "All" ||
            product.brand === selectBrand;

        return Brand && Category;

    });

    DisplayProduct(filterProduct);
}

DisplayProduct(Products);

// Add To Cart
function AddToCart(id) {

    const product = Products.find(product => product.id === id);

    alert(`${product.name} added to cart!`);

}

// Display all products when page loads



