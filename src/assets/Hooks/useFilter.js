import { useState } from "react";

export function useFilter(DataList, callback) {
  const [filter, setFilter] = useState("All");
  const filteredData =
    filter === "All"
      ? DataList
      : DataList.filter((data) => callback(data).includes(filter));

  return [filteredData, setFilter];
}
