const form = document.getElementById('expenseTracker');
const expenseInput = document.getElementById('expense');
const descriptionSelect = document.getElementById('description');
const categorySelect = document.getElementById('category');
const expenseList = document.getElementById('expenseList');

const totalDisplay = document.createElement('h3');
expenseList.after(totalDisplay);


let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function saveAndRender() {
  localStorage.setItem('expenses', JSON.stringify(expenses));
  expenseList.innerHTML = '';
  let totalAmount = 0;

  expenses.forEach((expense) => {
    totalAmount += expense.amount;

    const listItem = document.createElement('li');
    listItem.textContent = `₹${expense.amount} - ${expense.description} (${expense.category}) `;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.type = 'button';
    deleteBtn.addEventListener('click', () => {
      expenses = expenses.filter((item) => item.id !== expense.id);
      saveAndRender();
    });

    listItem.appendChild(deleteBtn);
    expenseList.appendChild(listItem);
  });

  totalDisplay.textContent = `Total: ₹${totalAmount.toFixed(2)}`;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const amount = parseFloat(expenseInput.value);
  const description = descriptionSelect.options[descriptionSelect.selectedIndex].text;
  const category = categorySelect.options[categorySelect.selectedIndex].text;

  if (isNaN(amount) || amount <= 0) {
    alert('Please enter a valid amount.');
    return;
  }


  const newExpense = {
    id: Date.now(),
    amount,
    description,
    category,
  };

  expenses.push(newExpense);
  saveAndRender();

  expenseInput.value = '';
});

saveAndRender();
