const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 3000;

let transactions = [];
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  const income = transactions
    .filter(t => t.type === "Income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "Expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Wallet Expense Tracker</title>
  <style>
    body {
      margin: 0;
      font-family: Poppins, Arial, sans-serif;
      background: linear-gradient(135deg, #1e3c72, #2a5298);
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100vh;
    }
    .container {
      background: #ffffff1a;
      backdrop-filter: blur(10px);
      padding: 30px;
      border-radius: 20px;
      box-shadow: 0 8px 25px rgba(0,0,0,0.3);
      width: 700px;
      color: white;
      text-align: center;
    }
    h1 {
      font-size: 26px;
      margin-bottom: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
    }
    h1::before {
      content: '💰';
      font-size: 28px;
    }
    .total {
      font-size: 18px;
      margin-bottom: 20px;
      color: #ffd700;
    }
    form {
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 15px;
    }
    input, select, button {
      padding: 8px 10px;
      border: none;
      border-radius: 6px;
      font-size: 15px;
    }
    select, input {
      width: 160px;
    }
    button {
      background: #ffd700;
      color: #222;
      font-weight: bold;
      cursor: pointer;
      transition: 0.3s;
    }
    button:hover {
      background: #ffca2c;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      background: #fff;
      color: #000;
      border-radius: 10px;
      overflow: hidden;
    }
    th, td {
      padding: 10px;
      text-align: center;
      border-bottom: 1px solid #ccc;
    }
    th {
      background: #007bff;
      color: white;
    }
    .summary {
      margin-top: 20px;
      display: flex;
      justify-content: space-around;
      font-weight: bold;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Wallet Expense Tracker</h1>
    <div class="total">Total Balance: ₹${balance.toFixed(2)}</div>
    <form method="POST" action="/add">
      <select name="type">
        <option>Income</option>
        <option>Expense</option>
      </select>
      <input name="amount" type="number" step="0.01" placeholder="Amount" required />
      <input name="desc" placeholder="Note" required />
      <button type="submit">Add</button>
    </form>
    <table>
      <tr>
        <th>Type</th>
        <th>Amount</th>
        <th>Note</th>
        <th>Date & Time</th>
      </tr>
      ${transactions.map(t => `
        <tr>
          <td>${t.type}</td>
          <td>₹${t.amount}</td>
          <td>${t.desc}</td>
          <td>${t.time}</td>
        </tr>`).join("")}
    </table>
    <div class="summary">
      <div>Income: ₹${income.toFixed(2)}</div>
      <div>Expense: ₹${expense.toFixed(2)}</div>
    </div>
  </div>
</body>
</html>
  `);
});

app.post("/add", (req, res) => {
  const { desc, amount, type } = req.body;
  const now = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
  transactions.unshift({ desc, amount: parseFloat(amount), type, time: now });
  res.redirect("/");
});

app.listen(PORT, () =>
  console.log("🚀 Wallet Tracker running at http://localhost:" + PORT)
);
