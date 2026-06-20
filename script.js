const addBtn =
document.querySelector(".add-btn");
const transactioncontainer =
document.getElementById("transactions");
addBtn.addEventListener("click", () => {
    let expenseName = prompt("Enter Expense Name:");
    if(expenseName && expenseName.trim() !== ""){
        let transaction = 
    document.createElement("div");
    transaction.classList.add("transaction");
           transaction.innerHTML = `
           <h4>${expenseName}</h4>
           <button class="delete-btn">delete</button>
           `;
    transactioncontainer.appendChild(transaction);
    transaction.querySelector(".delete-btn")
            .addEventListener("click", () => {
                transaction.remove();
            })
    }
});
let totalIncome = 0;
let totalExpense = 0;

function addIncome() {
    let income =
Number(document.getElementById("incomeInput").value);

     totalIncome += income;
     document.getElementById("income").innerText
     =
          "₹" + totalIncome.toFixed(2);
    updateBalance();

document.getElementById("incomeInput").value =
"";
}
function addExpense() {
    let expense =
number(document.getElementById("expenseInput").value);
     totalExpense += expense;

document.getElementById("expense").innerText =
         "₹" + totalExpense.toFixed(2);
    updateBalance();
document.getElementById("expenseInput").value =
"";
}
function updateBalance() {
    let balance = totalIncome - totalExpense;

document.getElementById("balance").innerText =
         "₹" + balance.toFixed(2);
}
const addBtn =
document.querySelector(".add-btn");
const transactioncontainer =
document.getElementById("transactions");
addBtn.addEventListener("click", () => {
    let expenseName = prompt("Enter ExpenseName:");
    if(expenseName && expenseName.trim() !==
""){
    let transaction =
document.createElement("div");
transaction.classList.add("transaction");
        transaction.innerHTML = `
          <h4>${expenseName}</h4>
          <button class="delete-btn">Delete
          </button> 
                   `;
transactioncontainer.appendChild(transaction);
transaction.querySelector("delete-btn")
        .addEventListener("click", () => {
            transaction.remove();
        });
    }
});