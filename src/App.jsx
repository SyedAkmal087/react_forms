import { useState } from "react";
import Inputform from "./assets/Components/Inputform";
import Datalist from "./assets/Components/Datalist";
import expenseData from "./expenseData";

function App() {
  const [expenses, setExpenses] = useState(expenseData);
  const [Expense, SetExpense] = useState({
    title: "",
    category: "",
    amount: "",
  });
  const [editRowId, setEditRowId] = useState("");

  return (
    <div className="appcontainer">
      <h1 className="header">Track Your Expense </h1>
      <div className="hero-section">
        <Inputform
          setExpenses={setExpenses}
          SetExpense={SetExpense}
          Expense={Expense}
          editRowId={editRowId}
          setEditRowId={setEditRowId}
        />
        <Datalist
          expenses={expenses}
          setExpenses={setExpenses}
          SetExpense={SetExpense}
          setEditRowId={setEditRowId}
        />
      </div>
    </div>
  );
}

export default App;
