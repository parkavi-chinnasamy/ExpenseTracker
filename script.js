let totalExpense = 0;
function addExpense() {
    const name = document.getElementById("name").value;
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;

    if (name === "" || amount <= 0 || category === "") {
        alert("Please enter valid expense details");
        return;
    }

    const li = document.createElement("li");
    li.className = "expense-item";

    li.innerHTML = `
        <div class="expense-info">
            <strong>${name}</strong><br>
            <span class="category">${category}</span>
        </div>
        <div>
            ₹${amount}
            <button class="delete-btn" onclick="deleteExpense(this, ${amount})">X</button>
        </div>
    `;
    document.getElementById("expenseList").appendChild(li);
    totalExpense += amount;
    document.getElementById("totalAmount").innerText = totalExpense;

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";  }

function deleteExpense(button, amount) {
    const expenseItem = button.parentElement.parentElement;
    expenseItem.remove();
    totalExpense -= amount;
   document.getElementById("totalAmount").innerText = totalExpense; }

