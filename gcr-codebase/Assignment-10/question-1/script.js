$(document).ready(function () {

    $("#search").on("input", function () {

        let value = $(this).val().trim();

        if (value === "") {
            $("#results").html("");
            $("#loading").html("");
            return;
        }

        $("#loading").html("Loading...");

        $.ajax({
            url: "http://localhost:3001/products",
            method: "GET",
            data: { q: value },

            success: function (products) {

                $("#loading").html("");
                $("#results").html("");

                if (products.length === 0) {
                    $("#results").html("No products found");
                    return;
                }

                products.forEach(function (product) {

                    $("#results").append(`
                        <div>
                            <img src="${product.image}" width="100">
                            <h3>${product.name}</h3>
                            <p>Price: ₹${product.price}</p>
                        </div>
                        <hr>
                    `);

                });

            },

            error: function () {
                $("#loading").html("Something went wrong");
            }
        });

    });

});
