// ======================================
// HypoCalc CZ
// charts.js
// ======================================

let costChart = null;
let balanceChart = null;

/**
 * Create Doughnut Chart
 */
function createCostChart() {

    const canvas = document.getElementById("costChart");

    if (!canvas) return;

    costChart = new Chart(canvas, {

        type: "doughnut",

        data: {

            labels: [

                "Own Funds",
                "Mortgage",
                "Interest"

            ],

            datasets: [

                {

                    data: [0, 0, 0],

                    backgroundColor: [

                        "#22c55e",
                        "#3b82f6",
                        "#f59e0b"

                    ],

                    borderWidth: 0

                }

            ]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    position: "bottom"

                }

            }

        }

    });

}

/**
 * Update Doughnut Chart
 */

function updateCostChart(input, result) {

    if (!costChart) return;

    costChart.data.datasets[0].data = [

        input.downPayment,
        result.mortgageAmount,
        result.totalInterest

    ];

    costChart.update();

}

/**
 * Create Mortgage Balance Chart
 */

function createBalanceChart() {

    const canvas = document.getElementById("balanceChart");

    if (!canvas) return;

    balanceChart = new Chart(canvas, {

        type: "line",

        data: {

            labels: [],

            datasets: [

                {

                    label: "Remaining Mortgage",

                    data: [],

                    fill: true,

                    borderColor: "#2563eb",

                    backgroundColor: "rgba(37,99,235,.15)",

                    tension: 0.35

                }

            ]

        },

        options: {

            responsive: true,

            plugins: {

                legend: {

                    display: false

                }

            },

            scales: {

                y: {

                    beginAtZero: true

                }

            }

        }

    });

}

/**
 * Update Mortgage Balance Chart
 */

function updateBalanceChart(input, result) {

    if (!balanceChart) return;

    const labels = [];

    const values = [];

    const monthlyRate =
        input.interestRate / 100 / 12;

    let balance =
        result.mortgageAmount;

    const payment =
        result.monthlyPayment;

    const months =
        input.loanTerm * 12;

    for (let month = 1; month <= months; month++) {

        const interest =
            balance * monthlyRate;

        const principal =
            payment - interest;

        balance -= principal;

        if (month % 12 === 0) {

            labels.push(

                "Year " + (month / 12)

            );

            values.push(

                Math.max(

                    Math.round(balance),

                    0

                )

            );

        }

    }

    balanceChart.data.labels = labels;

    balanceChart.data.datasets[0].data = values;

    balanceChart.update();

}

/**
 * Create all charts
 */

function initializeCharts() {

    createCostChart();

    createBalanceChart();

}

/**
 * Update all charts
 */

function updateCharts(input, result) {

    updateCostChart(input, result);

    updateBalanceChart(input, result);

}