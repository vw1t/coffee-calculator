document.getElementById("calculateBtn").addEventListener("click", function() {
    const espresso = parseInt(document.getElementById("espresso").value) || 0;
    const latte = parseInt(document.getElementById("latte").value) || 0;
    const cappuccino = parseInt(document.getElementById("cappuccino").value) || 0;

    const total = (espresso * 2) + (latte * 3) + (cappuccino * 3);

    document.getElementById("total").textContent = "Total: €" + total;
});
