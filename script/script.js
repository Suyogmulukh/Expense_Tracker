// Get DOM elements
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const transactionForm = document.getElementById("transactionForm");
const textInput = document.getElementById("text");
const amountInput = document.getElementById("amount");
const typeSelect = document.getElementById("type");
const transactionList = document.getElementById("transactionList");
const themeToggle = document.getElementById("themeToggle");

// Initialize transactions array
let transactions = [];

// Load transactions from localStorage
function loadTransactions() {
  const storedTransactions = localStorage.getItem("transactions");
  if (storedTransactions) {
    transactions = JSON.parse(storedTransactions);
  }
}

// Save transactions to localStorage
function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Add transaction
function addTransaction(e) {
  e.preventDefault();

  const text = textInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const type = typeSelect.value;

  if (text === "" || isNaN(amount)) {
    alert("Please enter valid details");
    return;
  }

  const transaction = {
    id: Date.now(),
    text: text,
    amount: type === "expense" ? -Math.abs(amount) : Math.abs(amount),
    type: type,
  };

  transactions.push(transaction);
  saveTransactions();

  // Reset form
  transactionForm.reset();

  // Update UI
  updateUI();
}

// Delete transaction
function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
  saveTransactions();
  updateUI();
}

// Update balance, income, and expense
function updateValues() {
  const amounts = transactions.map((t) => t.amount);

  const total = amounts.reduce((acc, val) => acc + val, 0).toFixed(2);
  const income = amounts
    .filter((val) => val > 0)
    .reduce((acc, val) => acc + val, 0)
    .toFixed(2);
  const expense = Math.abs(
    amounts.filter((val) => val < 0).reduce((acc, val) => acc + val, 0)
  ).toFixed(2);

  balanceEl.textContent = `₹${total}`;
  incomeEl.textContent = `₹${income}`;
  expenseEl.textContent = `₹${expense}`;
}

// Display transactions
function displayTransactions() {
  transactionList.innerHTML = "";

  if (transactions.length === 0) {
    transactionList.innerHTML =
      '<div class="empty-state"><p>No transactions yet. Add your first transaction!</p></div>';
    return;
  }

  transactions.forEach((transaction) => {
    const sign = transaction.amount < 0 ? "-" : "+";
    const item = document.createElement("li");
    item.classList.add("transaction-item");
    item.classList.add(transaction.amount < 0 ? "expense-item" : "income-item");

    item.innerHTML = `
                    <div class="transaction-details">
                        <div class="transaction-text">${transaction.text}</div>
                        <div class="transaction-category">${
                          transaction.type
                        }</div>
                    </div>
                    <span class="transaction-amount ${
                      transaction.amount < 0 ? "expense" : "income"
                    }">
                        ${sign}₹${Math.abs(transaction.amount).toFixed(2)}
                    </span>
                    <button class="delete-btn" onclick="deleteTransaction(${
                      transaction.id
                    })"><i class="ri-delete-bin-line"></i></button>
                `;

    transactionList.appendChild(item);
  });
}

// Update UI
function updateUI() {
  displayTransactions();
  updateValues();
}

// Background images for AI theme
const LIGHT_BG =
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80";
const DARK_BG =
  "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1200&q=80";

// Set background image based on theme
function setBackgroundForTheme(theme) {
  if (theme === "dark") {
    document.body.style.backgroundImage = `url('${DARK_BG}')`;
  } else {
    document.body.style.backgroundImage = `url('${LIGHT_BG}')`;
  }
}

// Theme toggle
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);

  themeToggle.innerHTML =
    newTheme === "dark"
      ? '<i class="ri-sun-line"></i>'
      : '<i class="ri-moon-line"></i>';

  setBackgroundForTheme(newTheme);
}

// Load theme
function loadTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeToggle.innerHTML =
    savedTheme === "dark"
      ? '<i class="ri-sun-line"></i>'
      : '<i class="ri-moon-line"></i>';
  setBackgroundForTheme(savedTheme);
}

// Event listeners
transactionForm.addEventListener("submit", addTransaction);
themeToggle.addEventListener("click", toggleTheme);

// Initialize app
loadTheme();
loadTransactions();
updateUI();
