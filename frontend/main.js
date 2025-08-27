// main.js
// Frontend JavaScript to interact with Flask backend REST API

const form = document.getElementById('expenseForm');
const expensesDiv = document.getElementById('expenses');
const loadBtn = document.getElementById('loadExpenses');

const API_URL = 'http://localhost:5000';  // Change this if your backend runs elsewhere

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const user_id = document.getElementById('userId').value.trim();
  const amount = document.getElementById('amount').value.trim();
  const category = document.getElementById('category').value;
  const description = document.getElementById('description').value.trim();

  if (!user_id) {
    alert('Please enter a user ID');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/expenses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id, amount, category, description }),
    });

    const data = await response.json();

    if (response.ok) {
      alert(data.message);
      form.reset();
      loadExpenses(user_id);
    } else {
      alert('Error: ' + data.error);
    }
  } catch (error) {
    alert('Request failed: ' + error);
  }
});

loadBtn.addEventListener('click', () => {
  const user_id = document.getElementById('userId').value.trim();
  if (!user_id) {
    alert('Enter a user ID to load expenses');
    return;
  }
  loadExpenses(user_id);
});

async function loadExpenses(user_id) {
  try {
    const response = await fetch(`${API_URL}/expenses/${user_id}`);
    const data = await response.json();

    if (response.ok) {
      renderExpenses(data.expenses);
    } else {
      expensesDiv.innerHTML = `<p>Error loading expenses: ${data.error}</p>`;
    }
  } catch (err) {
    expensesDiv.innerHTML = `<p>Request failed: ${err}</p>`;
  }
}

function renderExpenses(expenses) {
  if (!expenses.length) {
    expensesDiv.innerHTML = '<p>No expenses found.</p>';
    return;
  }

  let html = `
    <table>
      <thead>
        <tr>
          <th>Timestamp</th>
          <th>Amount (USD)</th>
          <th>Category</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
  `;

  expenses.forEach(exp => {
    html += `
      <tr>
        <td>${exp.timestamp ? new Date(exp.timestamp).toLocaleString() : 'N/A'}</td>
        <td>${exp.amount.toFixed(2)}</td>
        <td>${exp.category}</td>
        <td>${exp.description}</td>
      </tr>
    `;
  });

  html += '</tbody></table>';
  expensesDiv.innerHTML = html;
}
