const form = document.getElementById("userForm");

const usersList = document.getElementById("usersList");

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const phone = document.getElementById("phone").value;

    const email = document.getElementById("email").value;


    const response = await fetch("/users", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            phone,
            email
        })

    });


    const data = await response.json();

    console.log(data);

    form.reset();

    getUsers();

});


async function getUsers() {

    const response = await fetch("/users");

    const users = await response.json();

    usersList.innerHTML = "";


    users.forEach((user) => {

        const div = document.createElement("div");

        div.className = "user";

        div.innerHTML = `
            <strong>${user.name}</strong>
            -
            ${user.email}
            -
            ${user.phone}

            <button
                class="delete-btn"
                onclick="deleteUser(${user.id})">
                Delete
            </button>
            <button
                class="update-btn"
                onclick="updateUser(${user.id})">
                Update
            </button>
        `;

        usersList.appendChild(div);

    });
}



async function deleteUser(id) {

    const response = await fetch(`/users/${id}`, {

        method: "DELETE"

    });


    const data = await response.json();

    console.log(data);

    getUsers();
}
async function updateUser(id) {

    const name = prompt("Enter new name:");

    if (name === null) {
        return;
    }

    const phone = prompt("Enter new phone:");

    if (phone === null) {
        return;
    }

    const email = prompt("Enter new email:");

    if (email === null) {
        return;
    }


    const response = await fetch(`/users/${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            phone,
            email
        })

    });


    const data = await response.json();

    console.log(data);

    getUsers();
}


getUsers();