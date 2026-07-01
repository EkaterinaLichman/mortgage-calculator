// ================================
// ELEMENTS
// ================================

const form = document.getElementById("mortgage-form");

const propertyPriceInput = document.getElementById("property-price");
const downPaymentInput = document.getElementById("down-payment");
const interestRateInput = document.getElementById("interest-rate");
const loanTermInput = document.getElementById("loan-term");

const mortgageAmountElement = document.getElementById("mortgage-amount");
const monthlyPaymentElement = document.getElementById("monthly-payment");
const totalInterestElement = document.getElementById("total-interest");
const totalPaidElement = document.getElementById("total-paid");

// ================================
// EVENTS
// ================================

form.addEventListener("submit", calculateMortgage);

// ================================
// MAIN FUNCTION
// ================================

function calculateMortgage(event) {

    event.preventDefault();

    // Read values

    const propertyPrice = Number(propertyPriceInput.value);
    const downPayment = Number(downPaymentInput.value);
    const interestRate = Number(interestRateInput.value);
    const loanTerm = Number(loanTermInput.value);

    // Validation

    if (!validateInputs(propertyPrice, downPayment, interestRate, loanTerm)) {
        return;
    }

    // Mortgage amount

    const mortgageAmount = propertyPrice - downPayment;

    // Calculate payment

    const monthlyPayment = calculateMonthlyPayment(
        mortgageAmount,
        interestRate,
        loanTerm
    );

    // Calculate totals

    const totalPaid = monthlyPayment * loanTerm * 12;

    const totalInterest = totalPaid - mortgageAmount;

    // Display

    displayResults(
        mortgageAmount,
        monthlyPayment,
        totalInterest,
        totalPaid
    );

}

// ================================
// VALIDATION
// ================================

function validateInputs(price, down, rate, years) {

    if (price <= 0) {

        alert("Property price must be greater than 0.");

        return false;

    }

    if (down < 0) {

        alert("Down payment cannot be negative.");

        return false;

    }

    if (down >= price) {

        alert("Down payment cannot be greater than the property price.");

        return false;

    }

    if (rate <= 0) {

        alert("Interest rate must be greater than 0.");

        return false;

    }

    if (years <= 0) {

        alert("Loan term must be greater than 0.");

        return false;

    }

    return true;

}

// ================================
// MORTGAGE FORMULA
// ================================

function calculateMonthlyPayment(amount, annualRate, years) {

    const monthlyRate = annualRate / 100 / 12;

    const payments = years * 12;

    const payment =
        amount *
        (monthlyRate * Math.pow(1 + monthlyRate, payments)) /
        (Math.pow(1 + monthlyRate, payments) - 1);

    return payment;

}

// ================================
// DISPLAY
// ================================

function displayResults(
    mortgageAmount,
    monthlyPayment,
    totalInterest,
    totalPaid
) {

    mortgageAmountElement.textContent =
        formatCurrency(mortgageAmount);

    monthlyPaymentElement.textContent =
        formatCurrency(monthlyPayment);

    totalInterestElement.textContent =
        formatCurrency(totalInterest);

    totalPaidElement.textContent =
        formatCurrency(totalPaid);

}

// ================================
// FORMAT
// ================================

function formatCurrency(number) {

    return number.toLocaleString("cs-CZ", {

        maximumFractionDigits: 0

    }) + " Kč";

}