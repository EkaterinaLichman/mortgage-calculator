// =====================================
// HypoCalc CZ
// table.js
// Creates the amortization schedule
// =====================================

/**
 * Build amortization table
 */
function generateAmortizationTable(input, result) {

    const tableBody = document.getElementById("amortization-body");

    if (!tableBody) return;

    tableBody.innerHTML = "";

    let balance = result.mortgageAmount;

    const monthlyRate = input.interestRate / 100 / 12;

    const monthlyPayment = result.monthlyPayment;

    const totalMonths = input.loanTerm * 12;

    for (let month = 1; month <= totalMonths; month++) {

        const interestPayment = balance * monthlyRate;

        const principalPayment = monthlyPayment - interestPayment;

        balance -= principalPayment;

        if (balance < 0) {
            balance = 0;
        }

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${month}</td>

            <td>${formatCZK(monthlyPayment)}</td>

            <td>${formatCZK(interestPayment)}</td>

            <td>${formatCZK(principalPayment)}</td>

            <td>${formatCZK(balance)}</td>

        `;

        tableBody.appendChild(row);

    }

}

/**
 * Remove all rows
 */
function clearAmortizationTable() {

    const tableBody = document.getElementById("amortization-body");

    if (!tableBody) return;

    tableBody.innerHTML = "";

}

/**
 * Jump to selected year
 */
function getYearData(year, input, result) {

    let balance = result.mortgageAmount;

    const monthlyRate = input.interestRate / 100 / 12;

    const payment = result.monthlyPayment;

    const targetMonth = year * 12;

    for (let month = 1; month <= targetMonth; month++) {

        const interest = balance * monthlyRate;

        const principal = payment - interest;

        balance -= principal;

    }

    return {

        year,

        remainingBalance: balance

    };

}