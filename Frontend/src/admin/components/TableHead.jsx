const TableHead = ({ columns = [] }) => {
  return (
    <thead className="bg-[#171717] text-gray-500 text-xs uppercase tracking-wider">
      <tr>
        {columns.map((column) => (
          <th
            key={column.key}
            className={`px-6 py-4 font-medium ${column.className || ""}`}
          >
            {column.label}
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHead;
