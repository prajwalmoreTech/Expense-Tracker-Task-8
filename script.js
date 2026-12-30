
const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");
const expenseDate = document.getElementById("expenseDate");

const expenseList = document.getElementById("expenseList");
const totalAmount = document.getElementById("totalAmount");

// Load expenses from Local Storage
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// Set today's date automatically
expenseDate.value = new Date().toLocaleDateString("en-CA");

// Add Expense
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;
    const date = expenseDate.value;

    // Validate input
    if (!name || !Number.isFinite(amount) || amount <= 0 || !category || !date) {
        alert("Please enter valid expense details.");
        return;
    }

    // Create expense object
    const expense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: category,
        date: date
    };

    // Add expense to array
    expenses.push(expense);

    // Save expenses
    saveExpenses();

    // Update display
    displayExpenses();

    // Reset form
    expenseForm.reset();

    // Set today's date again
    expenseDate.value = new Date().toLocaleDateString("en-CA");
});

// Save expenses in Local Storage
function saveExpenses() {

    localStorage.setItem("expenses", JSON.stringify(expenses));

}

// Display expenses
function displayExpenses() {

    expenseList.replaceChildren();

    // Calculate total
    const total = expenses.reduce(function(sum, expense) {
        return sum + expense.amount;
    }, 0);

    totalAmount.textContent = total.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });

    // Show empty message
    if (expenses.length === 0) {

        const message = document.createElement("p");
        message.className = "empty-message";
        message.textContent = "No expenses added yet.";

        expenseList.appendChild(message);
        return;
    }

    // Display each expense
    expenses.slice().reverse().forEach(function(expense) {

        const item = document.createElement("div");
        item.className = "expense-item";

        const info = document.createElement("div");
        info.className = "expense-info";

        const title = document.createElement("h3");
        title.textContent = expense.name;

        const details = document.createElement("p");
        details.textContent =
            `${expense.category} | ${expense.date}`;

        info.appendChild(title);
        info.appendChild(details);

        const right = document.createElement("div");
        right.className = "expense-right";

        const amount = document.createElement("span");
        amount.className = "expense-amount";

        amount.textContent = "-" + expense.amount.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR"
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        // Delete expense
        deleteBtn.addEventListener("click", function() {
            deleteExpense(expense.id);
        });

        right.appendChild(amount);
        right.appendChild(deleteBtn);

        item.appendChild(info);
        item.appendChild(right);

        expenseList.appendChild(item);

    });

}

// Delete expense
function deleteExpense(id) {

    expenses = expenses.filter(function(expense) {
        return expense.id !== id;
    });

    saveExpenses();
    displayExpenses();

}

// Initial display
displayExpenses();
