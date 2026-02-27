// Function for Discount button
function buttonDiscount() {

    let origBudget = document.getElementById("budget").value;
    let discountedPrice = Number(origBudget * 0.2);

    document.getElementById("disc-box").innerHTML = `
        <div class="container bg-secondary p-3">
            <h4 class="text-white">Recommended Brands</h4>

            <button class="btn btn-primary mt-3">Acer</button>
            <button class="btn btn-primary mt-3">Lenovo</button>
            <button class="btn btn-primary mt-3">HP</button>

            <p class="text-light">
                Eligible discount:
                <span class="bg-dark text-white p-1">
                    ${discountedPrice}
                </span>
            </p>
        </div>
    `;
} 

// Store Location Function
function getLocation() {

    document.getElementById("store-loc").innerHTML = `
        <div class="container bg-secondary p-3">
            <h4 class="text-white">Branches</h4>

            <h5 class="text-warning">Acer</h5>
            <p class="text-white">Acer Flagship Store - SM Megamall</p>
            <p class="text-white">Acer Concept Store - Greenhills Shopping Center</p>

            <h5 class="text-warning">Lenovo</h5>
            <p class="text-white">Gigahertz SM North Edsa</p>
            <p class="text-white">Lenovo Exclusive Reseller Store - Gigahertz Computer Products SM Marikina</p>

            <h5 class="text-warning">HP</h5>
            <p class="text-white">HP World - SM Megamall</p>
            <p class="text-white">HP World - SM Araneta City </p>
            
        </div>
    `;
}
