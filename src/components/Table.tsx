import React from "react";
import "../App.scss";

type Column<T> = {
  key: keyof T;
  label: string;
};

type TableProps<T extends Record<string, unknown>> = { // ✅ se reemplaza any → unknown
  columns: readonly Column<T>[];
  data: readonly T[];
};

export default function Table<T extends Record<string, unknown>>({
  columns,
  data,
}: TableProps<T>) {
  return (
    <table className="custom-table">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={String(col.key)}>{col.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((item, index) => (
          <tr key={index}>
            {columns.map((col) => (
              <td key={String(col.key)}>{String(item[col.key])}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
