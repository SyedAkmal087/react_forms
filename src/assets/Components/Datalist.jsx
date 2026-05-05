import React, { useState } from "react";
import "./Datalist.css";
import { useFilter } from "../Hooks/useFilter";
import ContextMenu from "../Components/ContextMenu";

function Datalist({ expenses, setExpenses, SetExpense, setEditRowId }) {
  const [filteredData, setFilter] = useFilter(
    expenses,
    (data) => data.category,
  );
  const [position, setPosition] = useState({});
  const [Id, setId] = useState("");
  const totalExpense = filteredData.reduce((sum, item) => {
    return sum + Number(item.amount);
  }, 0);

  return (
    <div className="listcontainer">
      <table
        onClick={(e) => {
          setPosition({});
        }}
      >
        <thead>
          <tr>
            <th>Title</th>
            <th>
              <select
                name="options"
                id="options"
                onInput={(e) => {
                  setFilter(e.target.value);
                }}
              >
                <option value="All">All</option>
                <option value="Grocery">Grocery</option>
                <option value="Clothes">Clothes</option>
                <option value="Bills">Bills</option>
                <option value="Education">Education</option>
                <option value="Medicine">Medicine</option>
              </select>
            </th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map(({ id, title, category, amount }) => (
            <tr
              key={id}
              onContextMenu={(e) => {
                e.preventDefault();
                setPosition({ left: e.clientX + 10, top: e.clientY + 4 });
                setId(id);
              }}
            >
              <td>{title}</td>
              <td>{category}</td>
              <td>{amount}</td>
            </tr>
          ))}
          <tr>
            <td>Total</td>
            <td></td>
            <td>{totalExpense}</td>
          </tr>
        </tbody>
      </table>
      <ContextMenu
        position={position}
        expenses={expenses}
        setExpenses={setExpenses}
        RowId={Id}
        SetExpense={SetExpense}
        setPosition={setPosition}
        setEditRowId={setEditRowId}
      />
    </div>
  );
}

export default Datalist;
