import React, { useState } from "react";
import "./Inputform.css";
import TextField from "./TextField";
import Select from "./Select";

function Inputform({
  setExpenses,
  SetExpense,
  Expense,
  editRowId,
  setEditRowId,
}) {
  const [errors, setErrors] = useState({});

  const validationErrors = {
    title: [
      {
        required: true,
        Message: "Title is required",
      },
      {
        MinLenght: 4,
        Message: "Minimum length off title is 4 Characters",
      },
    ],
    category: [
      {
        required: true,
        Message: "Category must be provided",
      },
    ],
    amount: [
      {
        required: true,
        Message: "amount must be provided",
      },
      {
        Postive: true,
        Message: "Amount must be positive number",
      },
    ],
  };

  const HandleInput = (e) => {
    setErrors({});
    const { name, value } = e.target;
    SetExpense({ ...Expense, [name]: value });
  };

  const ValidateInput = (Expense) => {
    const errors = {};
    Object.entries(Expense).forEach(([key, value]) => {
      validationErrors[key].some((rule) => {
        if (rule.required && !value) {
          errors[key] = rule.Message;
          return true;
        }
        if (rule.MinLenght && rule.MinLenght > value.length) {
          errors[key] = rule.Message;
          return true;
        }
        if (rule.Postive && Number(value) < 0) {
          errors[key] = rule.Message;
          return true;
        }
      });
    });
    setErrors(errors);
    return errors;
  };

  function handleSubmit(e) {
    e.preventDefault();
    const error = ValidateInput(Expense);
    if (Object.keys(error).length > 0) return;
    if (editRowId) {
      setExpenses((prevStat) =>
        prevStat.map((singleExp) => {
          if (singleExp.id == editRowId) {
            return { ...Expense, id: editRowId };
          }
          return singleExp;
        }),
      );
      setEditRowId("");
      return;
    }
    const exp = { ...Expense, id: crypto.randomUUID() };
    setExpenses((prevStat) => [...prevStat, { ...exp }]);
  }
  return (
    <div className="formContainer">
      <form action="/" className="form" onSubmit={handleSubmit}>
        <TextField
          label="Title"
          type="text"
          name="title"
          id="title"
          value={Expense.title}
          HanldeInput={HandleInput}
          error={errors.title}
        />
        <Select
          label="Category"
          name="category"
          id="category"
          value={Expense.category}
          HandleInput={HandleInput}
          error={errors.category}
          defaultOption="Select Category"
          options={["Grocery", "Clothes", "Bills", "Education", "Medicine"]}
        />
        <TextField
          label="Amount"
          type="text"
          name="amount"
          id="amount"
          value={Expense.amount}
          HanldeInput={HandleInput}
          error={errors.amount}
        />
        <button type="submit">{editRowId ? "Save" : "Add"}</button>
      </form>
    </div>
  );
}

export default Inputform;
