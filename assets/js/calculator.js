// =====================================
// HypoCalc CZ
// Mortgage Calculator Functions
// =====================================

/**
 * Calculate monthly mortgage payment
 * @param {number} principal
 * @param {number} annualRate
 * @param {number} years
 * @returns {number}
 */
function calculateMonthlyPayment(principal, annualRate, years) {

    const monthlyRate = annualRate / 100 / 12;
    const totalPayments = years * 12;

    // Interest rate = 0%
    if (monthlyRate === 0) {
        return principal / totalPayments;
    }

    const payment =
        principal *
        (
            monthlyRate *
            Math.pow(1 + monthlyRate, totalPayments)
        ) /
        (
            Math.pow(1 + monthlyRate, totalPayments) - 1
        );

    return payment;

}

/**
 * Calculate complete mortgage information
 * @param {Object} input
 * @returns {Object}
 */
function calculateMortgage(input) {

    const mortgageAmount =
        input.propertyPrice - input.downPayment;

    const monthlyPayment =
        calculateMonthlyPayment(
            mortgageAmount,
            input.interestRate,
            input.loanTerm
        );

    const totalPaid =
        monthlyPayment *
        input.loanTerm *
        12;

    const totalInterest =
        totalPaid - mortgageAmount;

    return {

        propertyPrice: input.propertyPrice,

        downPayment: input.downPayment,

        mortgageAmount: mortgageAmount,

        monthlyPayment: monthlyPayment,

        totalInterest: totalInterest,

        totalPaid: totalPaid

    };

}

/**
 * Calculate Loan To Value (LTV)
 * @param {number} propertyPrice
 * @param {number} mortgageAmount
 * @returns {number}
 */
function calculateLTV(propertyPrice, mortgageAmount) {

    return (mortgageAmount / propertyPrice) * 100;

}

/**
 * Calculate total amount paid each year
 * @param {number} monthlyPayment
 * @returns {number}
 */
function calculateYearlyPayment(monthlyPayment) {

    return monthlyPayment * 12;

}

/**
 * Format Czech currency
 * Example:
 * 4800000 -> 4 800 000 Kč
 */
function formatCZK(value) {

    return Math.round(value).toLocaleString(
        "cs-CZ"
    ) + " Kč";

}

/**
 * Format percentage
 */
function formatPercent(value) {

    return Number(value).toFixed(2) + " %";

}

/**
 * Validate form values
 */
function validateMortgage(input) {

    if (input.propertyPrice <= 0) {

        alert("Please enter a valid property price.");

        return false;

    }

    if (input.downPayment < 0) {

        alert("Down payment cannot be negative.");

        return false;

    }

    if (input.downPayment >= input.propertyPrice) {

        alert("Down payment must be smaller than the property price.");

        return false;

    }

    if (input.interestRate <= 0) {

        alert("Please enter a valid interest rate.");

        return false;

    }

    if (input.loanTerm <= 0) {

        alert("Please enter a valid loan term.");

        return false;

    }

    return true;

}