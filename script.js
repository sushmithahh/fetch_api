const userList = document.getElementById("userList");
const reloadBtn = document.getElementById("reloadBtn");

async function fetchUsers() {
  userList.innerHTML = "<p>Loading data...</p>";
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    // If response is not OK, throw error
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const users = await response.json();
    displayUsers(users);

  } catch (error) {
    userList.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
  }
}

function displayUsers(users) {
  userList.innerHTML = "";
  users.forEach(user => {
    const card = document.createElement("div");
    card.classList.add("user-card");

    card.innerHTML = `
      <h2>${user.name}</h2>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
    `;
    userList.appendChild(card);
  });
}

// Fetch data on page load
fetchUsers();

// Reload button
reloadBtn.addEventListener("click", fetchUsers);
