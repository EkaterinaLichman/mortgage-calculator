// Get the form
const form = document.getElementById("mortgage-form");

// Listen for form submission
form.addEventListener("submit", function (event) {

    // Prevent page refresh
    event.preventDefault();

    // Get user input
    const propertyPrice = Number(document.getElementById("property-price").value);
    const downPayment = Number(document.getElementById("down-payment").value);
    const interestRate = Number(document.getElementById("interest-rate").value);
    const loanTerm = Number(document.getElementById("loan-term").value);

    // Calculate mortgage amount
    const mortgageAmount = propertyPrice - downPayment;

    // Convert annual interest to monthly
    const monthlyInterest = interestRate / 100 / 12;

    // Number of monthly payments
    const numberOfPayments = loanTerm * 12;

    // Monthly mortgage payment formula
    const monthlyPayment =
        mortgageAmount *
        (monthlyInterest * Math.pow(1 + monthlyInterest, numberOfPayments)) /
        (Math.pow(1 + monthlyInterest, numberOfPayments) - 1);

    // Total amount paid
    const totalPaid = monthlyPayment * numberOfPayments;

    // Total interest
    const totalInterest = totalPaid - mortgageAmount;

    // Display results
    document.getElementById("mortgage-amount").textContent =
        mortgageAmount.toLocaleString("cs-CZ") + " Kč";

    document.getElementById("monthly-payment").textContent =
        monthlyPayment.toLocaleString("cs-CZ", {
            maximumFractionDigits: 0
        }) + " Kč";

    document.getElementById("total-interest").textContent =
        totalInterest.toLocaleString("cs-CZ", {
            maximumFractionDigits: 0
        }) + " Kč";

    document.getElementById("total-paid").textContent =
        totalPaid.toLocaleString("cs-CZ", {
            maximumFractionDigits: 0
        }) + " Kč";

});