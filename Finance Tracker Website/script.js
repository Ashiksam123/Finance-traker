let budget = 0;
let totalSpent = 0;
let expenses = {};

const budgetDisplay = document.getElementById("budgetDisplay");
const totalDisplay = document.getElementById("totalDisplay");
const warningBox = document.getElementById("warningBox");

// Charts
let pieChart;
let barChart;

function setBudget() {
    budget = Number(document.getElementById("budgetInput").value);
    budgetDisplay.innerText = budget;
    checkWarning();
}

function addExpense() {
    const category = document.getElementById("category").value;
    const amount = Number(document.getElementById("amount").value);

    if (!category || !amount) return;

    if (!expenses[category]) {
        expenses[category] = 0;
    }

    expenses[category] += amount;
    totalSpent += amount;

    totalDisplay.innerText = totalSpent;

    updateCharts();
    checkWarning();

    document.getElementById("category").value = "";
    document.getElementById("amount").value = "";
}

function checkWarning() {
    if (totalSpent > budget && budget > 0) {
        warningBox.innerHTML =
            `<div class="alert alert-danger mt-2">
                ⚠ Budget Limit Exceeded!
            </div>`;
    } else {
        warningBox.innerHTML = "";
    }
}

// Chart Setup
function updateCharts() {

    const categories = Object.keys(expenses);
    const values = Object.values(expenses);

    // Pie Chart
    if (pieChart) pieChart.destroy();

    pieChart = new Chart(document.getElementById("pieChart"), {
        type: "pie",
        data: {
            labels: categories,
            datasets: [{
                data: values
            }]
        }
    });

    // Bar Chart
    if (barChart) barChart.destroy();

    barChart = new Chart(document.getElementById("barChart"), {
        type: "bar",
        data: {
            labels: categories,
            datasets: [{
                label: "Spending",
                data: values
            }]
        }
    });
}
