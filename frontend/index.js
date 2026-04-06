const api = "http://localhost:3000/expenses";
//crudcrud.com/api/c167e1e245894be5a256b2836b930f3b
// const api = "crudcrud.com/api/c167e1e245894be5a256b2836b930f3b";

function submitForm(event) {
  event.preventDefault();
}

let submitBtn = document.querySelector("#addExpense");
submitBtn.addEventListener("click", function (event) {
  let expenseAmount = document.querySelector("#expenseAmount").value;
  let description = document.querySelector("#description").value;
  let category = document.querySelector("#category").value;

  let obj = {
    expenseAmount: expenseAmount,
    description: description,
    category: category,
  };

  let spanError = document.querySelector("#editError");
  if (spanError) spanError.remove();

  // ✅ POST request
  axios
    .post(`${api}/add-expense`, obj)
    .then((result) => {
      console.log(result);
      document.querySelector("#listItem").innerHTML = "";
      showExpenseList();
    })
    .catch((err) => {
      console.log(err);
    });
});

document.addEventListener("DOMContentLoaded", function () {
  showExpenseList();
});

// ✅ GET request
async function showExpenseList() {
  const result = await axios.get(`${api}/get-expense`);
  const expenseList = result.data.data || result.data;

  let ul = document.querySelector("#listItem");
  ul.innerHTML = "";

  for (let i = 0; i < expenseList.length; i++) {
    let value = expenseList[i];
    let expenseAmount = value.expenseAmount;
    let description = value.description;
    let category = value.category;

    let li = document.createElement("li");
    li.setAttribute("data-cat", category ? category[0].toUpperCase() : "?");

    let infoDiv = document.createElement("div");
    infoDiv.className = "expense-info";

    let nameEl = document.createElement("div");
    nameEl.className = "expense-name";
    nameEl.textContent = description || "No description";

    let metaEl = document.createElement("div");
    metaEl.className = "expense-meta";
    metaEl.textContent = "₹" + expenseAmount + "  ·  " + category;

    infoDiv.appendChild(nameEl);
    infoDiv.appendChild(metaEl);

    let actionsDiv = document.createElement("div");
    actionsDiv.className = "card-actions";

    let dltBtn = document.createElement("button");
    dltBtn.textContent = "Delete";

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    actionsDiv.appendChild(dltBtn);
    actionsDiv.appendChild(editBtn);

    li.appendChild(infoDiv);
    li.appendChild(actionsDiv);

    document.querySelector("#listItem").appendChild(li);

    dltBtn.addEventListener("click", () => deleteItem(value.id));
    editBtn.addEventListener("click", () => editItem(value));
  }
}

// ✅ DELETE request
function deleteItem(id) {
  axios
    .delete(`${api}/delete-expense/${id}`)
    .then(() => {
      console.log("Expense deleted");
      document.querySelector("#listItem").innerHTML = "";
      showExpenseList();
    })
    .catch((err) => console.log(err));
}

// ✅ Edit still pre-fills form from the already-fetched data (no storage needed)
function editItem(value) {
  document.querySelector("#expenseAmount").value = value.expenseAmount;
  document.querySelector("#description").value = value.description;
  document.querySelector("#category").value = value.category;

  document.querySelector("#listItem").innerHTML = "";
  showExpenseList();

  let existingError = document.querySelector("#editError");
  if (existingError) {
    existingError.remove();
  }

  let createError = document.createElement("span");
  createError.id = "editError";
  createError.textContent = "✦  Make changes above and click Add Expense";
  document.querySelector("#list").appendChild(createError);
}
