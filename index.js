function submitForm(event) {
  event.preventDefault();
}
let submitBtn = document.querySelector("#addExpense");
submitBtn.addEventListener("click", function (event) {
  let expenseAmount = document.querySelector("#expenseAmount").value;
  let description = document.querySelector("#description").value;
  let category = document.querySelector("#category").value;
  let id = Date.now();
  let obj = {
    "expense amount": expenseAmount,
    category: category,
    description: description,
  };
  localStorage.setItem(id, JSON.stringify(obj));
  // let listItem = document.querySelector("#listItem");
  // let spanError = document.querySelector("#editError");
  // if (document.querySelector("#editError")) {
  //   listItem.removeChild(document.querySelector("#editError"));
  // }
  let spanError = document.querySelector("#editError");

  if (spanError) {
    spanError.remove();
  }
  document.querySelector("#listItem").innerHTML = "";
  showExpenseList();
});

document.addEventListener("DOMContentLoaded", function () {
  showExpenseList();
});

function showExpenseList() {
  for (let i = 0; i < localStorage.length; i++) {
    let key = localStorage.key(i);
    let value = JSON.parse(localStorage.getItem(key));
    let expenseAmount = value["expense amount"];
    let description = value["description"];
    let category = value["category"];

    let createItem = document.createElement("li");
    createItem.textContent =
      " " + expenseAmount + "-" + category + "-" + description + " ";
    let createDltBtn = document.createElement("button");
    createDltBtn.textContent = "Delete Expense";
    let createEditBtn = document.createElement("button");
    createEditBtn.textContent = "Edit Expense";
    createItem.appendChild(createDltBtn);
    createItem.appendChild(createEditBtn);
    document.querySelector("#listItem").appendChild(createItem);
    createDltBtn.addEventListener("click", function (event) {
      deleteItem(key);
    });
    createEditBtn.addEventListener("click", function (event) {
      editItem(key, createItem);
    });
  }
}

function deleteItem(key) {
  localStorage.removeItem(key);
  document.querySelector("#listItem").innerHTML = "";
  showExpenseList();
}

function editItem(key) {
  let storedData = JSON.parse(localStorage.getItem(key));
  document.querySelector("#expenseAmount").value = storedData["expense amount"];
  document.querySelector("#description").value = storedData["description"];
  document.querySelector("#category").value = storedData["category"];
  localStorage.removeItem(key);
  document.querySelector("#listItem").innerHTML = "";
  showExpenseList();
  let createError = document.createElement("span");
  createError.id = "editError";
  createError.style.color = "red";
  createError.textContent =
    "Make changes in the text-field and click the Add Expense button";
  document.querySelector("#list").appendChild(createError);
}
