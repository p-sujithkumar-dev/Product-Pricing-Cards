// Northstar — Monthly / Yearly pricing toggle
(function () {
  const buttons = {
    monthly: document.getElementById("monthly"),
    yearly: document.getElementById("yearly")
  };
  const prices = document.querySelectorAll(".price");
  const units = document.querySelectorAll(".unit");
  const billingDetails = document.querySelectorAll(".billing-detail");

  function setPeriod(period) {
    prices.forEach(function (price) {
      price.textContent = price.dataset[period];
    });

    units.forEach(function (unit) {
      unit.textContent = period === "monthly" ? "per month" : "per year";
    });

    billingDetails.forEach(function (detail) {
      detail.textContent = period === "monthly" ? "Billed monthly" : "Billed annually";
    });

    Object.keys(buttons).forEach(function (key) {
      const isActive = key === period;
      buttons[key].setAttribute("aria-pressed", String(isActive));
      buttons[key].classList.toggle("active", isActive);
    });
  }

  buttons.monthly.addEventListener("click", function () {
    setPeriod("monthly");
  });

  buttons.yearly.addEventListener("click", function () {
    setPeriod("yearly");
  });

  setPeriod("monthly");
})();
