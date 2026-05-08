let currentUser = localStorage.getItem("currentUser") || "User";
let balance = Number(localStorage.getItem("balance")) || 0;
let history = JSON.parse(localStorage.getItem("history")) || [];
const MAX_HISTORY = 5;

function updateUI() {
  document.getElementById("balance").innerText = balance;
  localStorage.setItem("balance", balance);
  showHistory();
}
function saveHistory(text) {
  history.push(text);

  if (history.length > MAX_HISTORY) {
    history = history.slice(-MAX_HISTORY);
  }

  localStorage.setItem("history", JSON.stringify(history));
  showHistory();
}

function showHistory() {
  let list = document.getElementById("history");
  list.innerHTML = "";

  let reversed = [...history].reverse();

  reversed.forEach((item, index) => {
    let realIndex = history.length - 1 - index;

    let li = document.createElement("li");

    li.innerHTML = `
      ${item}
      <button onclick="deleteHistory(${realIndex})"
        style="margin-left:10px; color:red;">
        Delete
      </button>
    `;

    list.appendChild(li);
  });
}

function clearHistory() {
  let confirmDelete = confirm("Are you sure you want to delete all history?");

  if (confirmDelete) {
    history = [];

    localStorage.setItem("history", JSON.stringify(history));

    showHistory();

    alert("All transaction history cleared!");
  }
}

function deleteHistory(index) {
  history.splice(index, 1);
  localStorage.setItem("history", JSON.stringify(history));
  showHistory();
}
function deposit() {
  let amount = Number(document.getElementById("depositAmount").value);

  if (amount > 0) {
    balance += amount;
    updateUI();
    saveHistory("Deposited " + amount + " RWF");
    document.getElementById("depositAmount").value = "";
  } else {
    alert("Invalid amount!");
  }
}

function withdraw() {
  let amount = Number(document.getElementById("withdrawAmount").value);

  if (amount > 0 && amount <= balance) {
    balance -= amount;
    updateUI();
    saveHistory("Withdrew " + amount + " RWF");
    document.getElementById("withdrawAmount").value = "";
  } else {
    alert("Not enough balance!");
  }
}

function transfer() {
  let amount = Number(document.getElementById("transferAmount").value);
  let receiverField = document.querySelector('input[placeholder="Receiver"]');
  let receiver = receiverField ? receiverField.value : "Receiver";

  if (amount > 0 && amount <= balance) {
    balance -= amount;
    updateUI();
    saveHistory("Transferred " + amount + " RWF to " + receiver);

    document.getElementById("transferAmount").value = "";
    if (receiverField) receiverField.value = "";
  } else {
    alert("Transfer failed! Check amount and balance.");
  }
}

function newReceipt() {
  let amount =
    document.getElementById("transferAmount").value ||
    document.getElementById("depositAmount").value ||
    document.getElementById("withdrawAmount").value;

  let receiverField = document.querySelector('input[placeholder="Receiver"]');
  let receiver = receiverField ? receiverField.value : "Self";

  amount = Number(amount);

  if (!amount || amount <= 0) {
    alert("Please enter a valid amount first.");
    return;
  }

  document.getElementById("receipt").innerHTML = `
    <h2>Transaction Receipt</h2>
    <p><strong>Name:</strong> ${receiver}</p>
    <p><strong>Amount:</strong> RWF ${amount}</p>
    <p><strong>Transaction ID:</strong> TX${Math.floor(Math.random() * 1000000)}</p>
    <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
  `;
}

function printReceipt() {
  const content = document.getElementById("receipt").innerHTML;

  if (!content) {
    alert("No receipt found. Click 'New Receipt' first.");
    return;
  }

  const win = window.open("", "", "width=600,height=600");

  win.document.write(`
    <html>
      <head>
        <title>Receipt</title>
        <style>
          body { font-family: Arial; padding: 20px; }
        </style>
      </head>
      <body>
        ${content}
      </body>
    </html>
  `);

  win.document.close();

  win.onload = function () {
    win.focus();
    win.print();
  };
}
window.addEventListener("load", updateUI);
