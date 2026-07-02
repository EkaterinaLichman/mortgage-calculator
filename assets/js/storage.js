// =====================================
// HypoCalc CZ
// storage.js
// Save and Load Calculations
// =====================================

const STORAGE_KEY = "hypocalc_saved_calculation";

/**
 * Save mortgage calculation
 */
function saveCalculation(input, result) {

    const data = {

        propertyPrice: input.propertyPrice,

        downPayment: input.downPayment,

        interestRate: input.interestRate,

        loanTerm: input.loanTerm,

        mortgageAmount: result.mortgageAmount,

        monthlyPayment: result.monthlyPayment,

        totalInterest: result.totalInterest,

        totalPaid: result.totalPaid,

        savedAt: new Date().toLocaleString()

    };

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(data)

    );

}

/**
 * Load saved calculation
 */
function loadCalculation() {

    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {

        return null;

    }

    return JSON.parse(savedData);

}

/**
 * Fill form with saved data
 */
function populateForm(saved) {

    if (!saved) return;

    document.getElementById("property-price").value =
        saved.propertyPrice;

    document.getElementById("down-payment").value =
        saved.downPayment;

    document.getElementById("interest-rate").value =
        saved.interestRate;

    document.getElementById("loan-term").value =
        saved.loanTerm;

}

/**
 * Restore dashboard values
 */
function populateResults(saved) {

    if (!saved) return;

    document.getElementById("monthly-payment").textContent =
        formatCZK(saved.monthlyPayment);

    document.getElementById("total-interest").textContent =
        formatCZK(saved.totalInterest);

    document.getElementById("total-paid").textContent =
        formatCZK(saved.totalPaid);

    document.getElementById("mortgage-amount").textContent =
        formatCZK(saved.mortgageAmount);

    document.getElementById("summary-price").textContent =
        formatCZK(saved.propertyPrice);

    document.getElementById("summary-downpayment").textContent =
        formatCZK(saved.downPayment);

    document.getElementById("summary-mortgage").textContent =
        formatCZK(saved.mortgageAmount);

    document.getElementById("summary-interest").textContent =
        formatCZK(saved.totalInterest);

}

/**
 * Load everything
 */
function restoreSavedCalculation() {

    const saved = loadCalculation();

    if (!saved) return;

    populateForm(saved);

    populateResults(saved);

}

/**
 * Remove saved calculation
 */
function clearSavedCalculation() {

    localStorage.removeItem(STORAGE_KEY);

}