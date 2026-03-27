
const nameInput = document.getElementById("usuario");
const emailInput = document.getElementById("email");
const userTableBody = document.getElementById("users-table-body");
const result = document.getElementById("result");
const saveButton = document.getElementById("save");
const clearButton = document.getElementById("limpar");

function showResult(message, type) {
  result.innerHTML = message;
  result.className = `result ${type}`;
}
function clearForm(){
    nameInput.value = "";
    emailInput.value = "";
}

function renderEmptyTable(message) {
  userTableBody.innerHTML = `
    <tr>
        <td colspan ="3" class="user-table-empty">${message}</td>
    </tr>
    `;
}
async function deleteUser(id) {
  showResult("excluindo registro...", "loading");
  const response = await fetch(`/users/${id}`, { method: "DELETE" });
  if (response.ok) {
    const users = await response.json();
    showResult("registro excluido com sucesso", "sucess");
    await loadUsers();
  } else {
    showResult(" problemas excluindo registro...", "error");
  }
}

function renderUsers(users) {
  if (users.length == 0) {
    renderEmptyTable("sem usuarios cadastrados");
  } else {
    userTableBody.innerHTML = "";
    let rowsTemp = "";
    for (let i = 0; i < users.length; i++) {
      console.log(i);
      rowsTemp += `
            <tr>
                <td>${users[i].name}</td>
                <td>${users[i].email}</td>
                <td class="user-table-actions-cell">
                    <button class="delete-user-button" onClick="deleteUser(${users[i].id_user})">
                        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <path d="M9 3h6l1 2h4v2H4V5h4l1-2zm1 6h2v8h-2V9zm4 0h2v8h-2V9zM7 9h2v8H7V9zm1 12a2 2 0 0 1-2-2V8h12v11a2 2 0 0 1-2 2H8z"
                            fill="currentColor">
                            </path>
                        </svg>
                    </button>
                </td>
            </tr>
        `;
    }
    userTableBody.innerHTML = rowsTemp;
  }
}

async function loadUsers() {
  const response = await fetch("/users");
  if (response.ok) {
    const users = await response.json();
    renderUsers(users);
  } else {
    renderEmptyTable("não foi possivel obter os resultados");
  }
}
async function createUser() {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  if (name && email) {
    showResult("cadastrando usuario...", "loading");
    const response = await fetch(`/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({name, email}),
    });
    if (response.ok) {
      const users = await response.json();
      clearForm()
      showResult("registro cadastrado com sucesso", "sucess");
      await loadUsers();
    } else {
      showResult(" problemas excluindo registro...", "error");
    }
  }else{
    showResult("campo não preenchido", "error");
  }
  
}

saveButton.addEventListener("click", function () {
  createUser();
});
clearButton.addEventListener("click", function () {
    clearForm();
});

loadUsers();
