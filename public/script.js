const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");

let editId = null;
function getExpenses() {

    axios
        .get("/api/expenses")

        .then((response) => {

            expenseList.innerHTML = "";

            const expenses = response.data;

            expenses.forEach((expense) => {

                showExpense(expense);

            });

        })

        .catch((error) => {

            console.log(error);

        });

}

function showExpense(expense) {

    const userItem = document.createElement("div");

    userItem.className = "card p-3 mb-3";

    userItem.innerHTML = `

        <h5>${expense.title}</h5>

        <p>Amount: ₹${expense.amount}</p>

        <p>Category: ${expense.category}</p>

        <p>Date: ${expense.date}</p>

        <button class="btn btn-warning editBtn">
            Edit
        </button>

        <button class="btn btn-danger deleteBtn">
            Delete
        </button>

    `;

    const editBtn = userItem.querySelector(".editBtn");


    editBtn.addEventListener("click", (event) => {

        // Put old values into the form

        document.getElementById("title").value =
            expense.title;

        document.getElementById("amount").value =
            expense.amount;

        document.getElementById("category").value =
            expense.category;

        document.getElementById("date").value =
            expense.date;


        // Store the ID of the expense
        editId = expense.id;

    });

    const deleteBtn = userItem.querySelector(".deleteBtn");


    deleteBtn.addEventListener("click", (event) => {

        axios
            .delete(`/api/expenses/${expense.id}`)

            .then(() => {

                userItem.remove();

            })

            .catch((error) => {

                console.log(error);

            });

    });


    expenseList.appendChild(userItem);

}

expenseForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const title =
        document.getElementById("title").value;

    const amount =
        document.getElementById("amount").value;

    const category =
        document.getElementById("category").value;

    const date =
        document.getElementById("date").value;
    if (editId !== null) {

        axios
            .put(`/api/expenses/${editId}`, {

                title: title,
                amount: amount,
                category: category,
                date: date

            })

            .then((response) => {

                console.log(
                    "Expense updated:",
                    response.data
                );
                editId = null;
                expenseForm.reset();
                getExpenses();

            })

            .catch((error) => {

                console.log(error);

            });

    }

    else {

        axios
            .post("/api/expenses", {

                title: title,
                amount: amount,
                category: category,
                date: date

            })

            .then((response) => {

                console.log(
                    "Expense added:",
                    response.data
                );


                expenseForm.reset();

                getExpenses();

            })

            .catch((error) => {

                console.log(error);

            });

    }

});




getExpenses();