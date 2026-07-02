// =====================================
// HypoCalc CZ
// Main Application
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    // -------------------------------
    // Initialize Charts
    // -------------------------------

    if (typeof initializeCharts === "function") {

        initializeCharts();

    }

    // -------------------------------
    // Restore Saved Calculation
    // -------------------------------

    if (typeof restoreSavedCalculation === "function") {

        restoreSavedCalculation();

    }

    // -------------------------------
    // Interest Rate Buttons
    // -------------------------------

    const rateButtons = document.querySelectorAll(".rate-btn");

    rateButtons.forEach(button => {

        button.addEventListener("click", () => {

            document.getElementById("interest-rate").value =
                button.dataset.rate;

        });

    });

    // -------------------------------
    // Mortgage Form
    // -------------------------------

    const form = document.getElementById("mortgage-form");

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const input = {

            propertyPrice: Number(
                document.getElementById("property-price").value
            ),

            downPayment: Number(
                document.getElementById("down-payment").value
            ),

            interestRate: Number(
                document.getElementById("interest-rate").value
            ),

            loanTerm: Number(
                document.getElementById("loan-term").value
            )

        };

        if (!validateMortgage(input)) {

            return;

        }

        const result = calculateMortgage(input);

        // ------------------------------------
        // Top Dashboard Cards
        // ------------------------------------

        document.getElementById("monthly-payment").textContent =
            formatCZK(result.monthlyPayment);

        document.getElementById("total-interest").textContent =
            formatCZK(result.totalInterest);

        document.getElementById("total-paid").textContent =
            formatCZK(result.totalPaid);

        document.getElementById("mortgage-amount").textContent =
            formatCZK(result.mortgageAmount);

        // ------------------------------------
        // Summary Card
        // ------------------------------------

        document.getElementById("summary-price").textContent =
            formatCZK(input.propertyPrice);

        document.getElementById("summary-downpayment").textContent =
            formatCZK(input.downPayment);

        document.getElementById("summary-mortgage").textContent =
            formatCZK(result.mortgageAmount);

        document.getElementById("summary-interest").textContent =
            formatCZK(result.totalInterest);

        // ------------------------------------
        // Charts
        // ------------------------------------

        if (typeof updateCharts === "function") {

            updateCharts(input, result);

        }

        // ------------------------------------
        // Table
        // ------------------------------------

        if (typeof generateAmortizationTable === "function") {

            generateAmortizationTable(input, result);

        }

        // ------------------------------------
        // Save Calculation
        // ------------------------------------

        if (typeof saveCalculation === "function") {

            saveCalculation(input, result);

        }

    });

    // -------------------------------
    // Reset Button
    // -------------------------------

    form.addEventListener("reset", () => {

        setTimeout(() => {

            document.getElementById("monthly-payment").textContent = "0 Kč";
            document.getElementById("total-interest").textContent = "0 Kč";
            document.getElementById("total-paid").textContent = "0 Kč";
            document.getElementById("mortgage-amount").textContent = "0 Kč";

            document.getElementById("summary-price").textContent = "0 Kč";
            document.getElementById("summary-downpayment").textContent = "0 Kč";
            document.getElementById("summary-mortgage").textContent = "0 Kč";
            document.getElementById("summary-interest").textContent = "0 Kč";

            if (typeof clearAmortizationTable === "function") {

                clearAmortizationTable();

            }

            if (typeof clearSavedCalculation === "function") {

                clearSavedCalculation();

            }

            if (typeof costChart !== "undefined" && costChart) {

                costChart.data.datasets[0].data = [0, 0, 0];
                costChart.update();

            }

            if (typeof balanceChart !== "undefined" && balanceChart) {

                balanceChart.data.labels = [];
                balanceChart.data.datasets[0].data = [];
                balanceChart.update();

            }

        }, 100);

    });

    // -------------------------------
    // PDF Button
    // -------------------------------

    const pdfButton = document.getElementById("download-pdf");

    if (pdfButton) {

        pdfButton.addEventListener("click", exportToPDF);

    }

});