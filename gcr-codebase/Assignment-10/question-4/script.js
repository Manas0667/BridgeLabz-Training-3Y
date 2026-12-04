async function loadDashboard() {

    let usersElement = document.getElementById("users");
    let ordersElement = document.getElementById("orders");
    let productsElement = document.getElementById("products");

    try {

        let results = await Promise.allSettled([
            fetch("http://localhost:3004/users").then(response => {
                if (!response.ok) throw new Error("Users API failed");
                return response.json();
            }),

            fetch("http://localhost:3004/orders").then(response => {
                if (!response.ok) throw new Error("Orders API failed");
                return response.json();
            }),

            fetch("http://localhost:3004/products").then(response => {
                if (!response.ok) throw new Error("Products API failed");
                return response.json();
            })
        ]);

        let [users, orders, products] = results;

        if (users.status === "fulfilled") {
            usersElement.innerHTML = "Total Users: " + users.value.length;
        } else {
            usersElement.innerHTML = "Users: Not Available";
        }

        if (orders.status === "fulfilled") {
            ordersElement.innerHTML = "Total Orders: " + orders.value.length;
        } else {
            ordersElement.innerHTML = "Orders: Not Available";
        }

        if (products.status === "fulfilled") {
            productsElement.innerHTML = "Total Products: " + products.value.length;
        } else {
            productsElement.innerHTML = "Products: Not Available";
        }

        if (results.some(result => result.status === "rejected")) {
            document.getElementById("warning").innerText =
                "Some data could not be loaded.";
        }

    } catch (error) {
        document.getElementById("warning").innerText =
            "Some data could not be loaded.";
    }

}

loadDashboard();