// Initialize the transactions array from localStorage, if available
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// Add a new transaction
function addTransaction() {
  const description = document.getElementById('description').value;
  const amount = parseFloat(document.getElementById('amount').value);
  const date = document.getElementById('date').value;
  const type = document.getElementById('transactionType').value;

  if (description && amount && date) {
    const transaction = {
      description,
      amount,
      date,
      type
    };

    // Add the transaction to the transactions array
    transactions.push(transaction);

    // Save the updated transactions array to localStorage
    localStorage.setItem('transactions', JSON.stringify(transactions));

    // Re-render the transactions list and update the summary
    displayTransactions();
    updateSummary();
  } else {
    alert('Please fill in all fields');
  }
}

// Display the list of transactions
function displayTransactions() {
  const transactionList = document.getElementById('transactionList');
  transactionList.innerHTML = '';  // Clear existing transactions
  
  // Loop through each transaction and create a list item
  transactions.forEach((transaction, index) => {
    const li = document.createElement('li');
    li.innerHTML = `${transaction.description} - $${transaction.amount} (${transaction.type}) - ${transaction.date}
      <button class="delete" onclick="deleteTransaction(${index})">X</button>`;
    transactionList.appendChild(li);
  });
}

// Update the summary with total income, expenses, and net balance
function updateSummary() {
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach(transaction => {
    if (transaction.type === 'income') {
      totalIncome += transaction.amount;
    } else if (transaction.type === 'expense') {
      totalExpense += transaction.amount;
    }
  });

  const netBalance = totalIncome - totalExpense;

  // Update the UI elements with calculated values
  document.getElementById('totalIncome').textContent = `Total Income: $${totalIncome.toFixed(2)}`;
  document.getElementById('totalExpense').textContent = `Total Expenses: $${totalExpense.toFixed(2)}`;
  document.getElementById('netBalance').textContent = `Net Balance: $${netBalance.toFixed(2)}`;
}

// Delete a transaction
function deleteTransaction(index) {
  // Remove the transaction at the specified index
  transactions.splice(index, 1);

  // Update localStorage with the modified transactions array
  localStorage.setItem('transactions', JSON.stringify(transactions));

  // Re-render the transaction list and update the summary
  displayTransactions();
  updateSummary();
}

// Refresh Data Function (Reset the transaction history)
function refreshData() {
  // Clear localStorage and reset transactions
  localStorage.removeItem('transactions');
  transactions = [];

  // Re-render the list and reset the summary
  displayTransactions();
  updateSummary();
}

// Initial Display
displayTransactions();
updateSummary();
