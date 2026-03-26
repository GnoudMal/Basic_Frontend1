let products = [
    { id: 1, name: "Kẹo mentos", category: "Thực phẩm", price: 2000, quantity: 200, description: "Ngon, ngọt" },
    { id: 2, name: "Apple watch", category: "Điện tử", price: 12000000, quantity: 15, description: "thông minh" },
    { id: 3, name: "Túi Gucci", category: "Thời trang", price: 45000000, quantity: 1, description: "Phong Cack" },
]

let idUpdate = null;
let nextId = 4;

let formTitle = document.getElementById("formTitle")
let form = document.querySelector("#productForm")

let nameInput = document.getElementById("productName")
let categoryChoice = document.getElementById("productCategory")
let priceInput = document.getElementById("productPrice")
let quantityInput = document.querySelector(".productQuantity")
let descriptionInput = document.getElementById("productDescription")

let btnSubmit = document.querySelector("#submitBtn")
let btnCancel = document.querySelector("#cancelBtn")
let btnClear = document.querySelector(".btn-clear")

let tbodyProduct = document.getElementById("productTableBody")
let searchInput = document.getElementById("searchInput")
let filterProduct = document.getElementById("filterCategory")

let totalProducts = document.getElementById("totalProducts")
let totalValue = document.getElementById("totalValue")
let totalQuantity = document.getElementById("totalQuantity")


let init = () => {
    renderProduct()
    updateStat()
}

let formatVND = (price) => {
    console.log(price);

    return price = price.toLocaleString('it-IT', { style: 'currency', currency: 'VND' });

}

let validateForm = (name, price, quantity) => {
    if (name === "") {
        Swal.fire({
            icon: "error",
            title: "Báo lỗi",
            text: "Không được nhập rỗng các trường!",
        });
        return false
    }

    if (price < 0 || quantity < 0) {
        Swal.fire({
            icon: "error",
            title: "Báo lỗi",
            text: "Giá và số lượng không được âm!",
        });
        return false;
    }
    return true;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let name = nameInput.value.trim();
    let category = categoryChoice.value.trim();
    let price = Number(priceInput.value)
    let quantity = Number(quantityInput.value)
    let description = descriptionInput.value;

    if (!validateForm(name, price, quantity)) return;


    if (idUpdate === null) {
        console.log("hi");

        let product = {
            id: nextId++,
            name,
            category,
            price,
            quantity,
            description
        }

        products.push(product);
        Swal.fire({
            title: "Thêm thành công!",
            text: "You clicked the button!",
            icon: "success"
        });
    } else {
        let updateProduct = products.find(product => product.id === idUpdate);
        if (!updateProduct) return;

        updateProduct.name = name;
        updateProduct.price = price;
        updateProduct.quantity = quantity;
        updateProduct.description = description;
        updateProduct.category = category;

        Swal.fire({
            title: "Sửa thành công!",
            text: "You clicked the button!",
            icon: "success"
        });
    }
    renderProduct(products);
})


let renderProduct = (list = products) => {
    let renderProduct = '';

    list.forEach(product => {
        renderProduct += `
            <tr>
                            <td>${product.id}</td>
                            <td><strong>${product.name}</strong></td>
                            <td>${product.category}</td>
                            <td class="price">${formatVND(product.price)}</td>
                            <td class="quantity">${product.quantity}</td>
                            <td class="description">${product.description}</td>
                            <td>
                                <div class="action-buttons">
                                    <button class="btn-edit" onclick="editProduct(${product.id})">
                                        ✏️ Sửa
                                    </button>
                                    <button class="btn-delete" onclick="deleteProduct(${product.id})">
                                        🗑️ Xóa
                                    </button>
                                </div>
                            </td>
                        </tr>
        `

        tbodyProduct.innerHTML = renderProduct;
    });
}

let deleteProduct = (id) => {
    let findProduct = products.find(product => product.id === id);
    if (!findProduct) return;

    const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
            confirmButton: "btn btn-success",
            cancelButton: "btn btn-danger"
        },
        buttonsStyling: true
    });
    swalWithBootstrapButtons.fire({
        title: "Are you sure?",
        text: `Bạn có muốn xóa sản phẩm ${findProduct.name}`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed) {
            products = products.filter(product => product.id !== findProduct.id);
            renderProduct(products)
            swalWithBootstrapButtons.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
            });
        } else if (
            /* Read more about handling dismissals below */
            result.dismiss === Swal.DismissReason.cancel
        ) {
            swalWithBootstrapButtons.fire({
                title: "Cancelled",
                text: "Your imaginary file is safe :)",
                icon: "error"
            });
        }
    });

}

let editProduct = (id) => {
    let updateProduct = products.find(product => product.id === id);
    if (!updateProduct) return;

    nameInput.value = updateProduct.name
    priceInput.value = updateProduct.price
    categoryChoice.value = updateProduct.category
    quantityInput.value = updateProduct.quantity
    descriptionInput.value = updateProduct.description;

    formTitle.textContent = "Sửa Sản Phẩm"
    btnSubmit.textContent = "Cập nhật"
    btnCancel.style.display = "inline-block"

    idUpdate = updateProduct.id;
}

let handleSearch = () => {
    let searchName = searchInput.value.toLowerCase();
    let filter = filterProduct.value;

    let filtered = products;

    if (searchName) {
        filtered = products.filter(product => {
            return product.name.toLowerCase().includes(searchName)
        })
    }

    if (filter) {
        filtered = products.filter(product => product.category === filter);
    }

    renderProduct(filtered)
}

searchInput.addEventListener('input', handleSearch)
filterProduct.addEventListener('change', handleSearch)

let updateStat = () => {
    totalProducts.textContent = products.length;

    totalValue.textContent = formatVND(products.reduce((total, product) => total + product.price, 0))

    totalQuantity.textContent = products.reduce((total, product) => total + product.quantity, 0)
}

init()