// Expense Tracker
const expenseForm = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const totalExpenseEl = document.getElementById("total-expense");
let totalExpense = 0;

expenseForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("expense-name").value;
  const amount = parseFloat(document.getElementById("expense-amount").value);
  const category = document.getElementById("expense-category").value;

  const li = document.createElement("li");
  li.innerHTML = `
    <div class="expense-header">
      <span>💸 ${name} - ₱${amount} <em>(${category})</em></span>
      <button class="delete">X</button>
    </div>
  `;

  li.querySelector(".delete").addEventListener("click", () => {
    totalExpense -= amount;
    totalExpenseEl.textContent = totalExpense.toFixed(2);
    expenseList.removeChild(li);
  });

  expenseList.appendChild(li);

  totalExpense += amount;
  totalExpenseEl.textContent = totalExpense.toFixed(2);

  expenseForm.reset();
});

// Habit Tracker
const habitForm = document.getElementById("habit-form");
const habitList = document.getElementById("habit-list");

habitForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const habit = document.getElementById("habit-name").value;
  const frequency = document.getElementById("habit-frequency").value;

  const li = document.createElement("li");
  li.innerHTML = `
    <div class="habit-header">
      <span>🔥 ${habit} <em>(${frequency})</em></span>
      <button class="delete">X</button>
    </div>
    <div class="progress-container">
      <div class="progress-bar"></div>
    </div>
    <p class="streak">Streak: <span class="streak-count">0</span> days</p>
    <button class="mark-done">Mark Done</button>
  `;

  const progressBar = li.querySelector(".progress-bar");
  const streakCount = li.querySelector(".streak-count");
  let streak = 0;

  li.querySelector(".mark-done").addEventListener("click", () => {
    streak++;
    streakCount.textContent = streak;
    progressBar.style.width = Math.min(streak * 10, 100) + "%";
  });

  li.querySelector(".delete").addEventListener("click", () => {
    habitList.removeChild(li);
  });

  habitList.appendChild(li);
  habitForm.reset();
});
