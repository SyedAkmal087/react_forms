import React from "react";
import "./contextmenu.css";
function ContextMenu({
  setPosition,
  position,
  expenses,
  setExpenses,
  RowId,
  SetExpense,
  setEditRowId,
}) {
  if (!position.left) {
    return;
  }

  return (
    <div className="menu" style={position}>
      <p
        className="btn"
        onClick={(e) => {
          let editExpense = expenses.find((exp) => exp.id == RowId);
          SetExpense({
            title: editExpense.title,
            category: editExpense.category,
            amount: editExpense.amount,
          });
          setEditRowId(RowId);
          setPosition({});
        }}
      >
        Edit
      </p>
      <p
        className="btn"
        onClick={(e) => {
          setExpenses((prevstate) =>
            prevstate.filter((exp) => exp.id !== RowId),
          );
          setPosition({});
        }}
      >
        Delete
      </p>
    </div>
  );
}

export default ContextMenu;
