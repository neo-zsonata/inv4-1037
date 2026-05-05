import React from "react";
import { listSalesPersons } from "../api/salesPersons.api.js";
import ListPickerModal from "./ListPickerModal.jsx";

const COLUMNS = [
  { key: "code", label: "Code" },
  { key: "name", label: "Name" },
  { key: "start_work_date", label: "Start Date", render: (v) => v ? v.slice(0, 10) : "-" },
];

export default function SalesPersonPickerModal({ isOpen, onClose, onSelect, initialSearch }) {
  const fetchData = React.useCallback((params) => listSalesPersons(params), []);

  const handleSelect = (row) => {
    onSelect(row.code, row.name); 
  };

  return (
    <ListPickerModal
      isOpen={isOpen}
      onClose={onClose}
      onSelect={handleSelect}
      initialSearch={initialSearch}
      title="Select Sale-Persons"
      searchPlaceholder="Search code, name"
      fetchData={fetchData}
      columns={COLUMNS}
      itemName="sale-person"
      emptySearch="No sale-persons found."
      emptyDefault="No sale-persons yet."
      getSelectLabel={(row) => `${row.code} - ${row.name}`}
    />
  );
}