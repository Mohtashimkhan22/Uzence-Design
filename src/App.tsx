import React, { useState } from "react";
import { InputField } from "./components/InputField/InputField";
import { DataTable } from "./components/DataTable/DataTable";
import type { Column } from "./components/DataTable/DataTable";

interface User {
  id: number;
  name: string;
  age: number;
}

const users: User[] = [
  { id: 1, name: "Mohtashim", age: 22 },
  { id: 2, name: "Aisha", age: 25 },
  { id: 3, name: "Rahul", age: 21 },
];

const columns: Column<User>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
];

function App() {
  const [value, setValue] = useState("");
  const [Email, setEmail] = useState("");
  const [selectedRows, setSelectedRows] = useState<User[]>([]);

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-8">
      <section className="space-y-4">
        <h1 className="text-2xl font-bold">InputField</h1>
        <InputField
          label="Username"
          placeholder="Enter your name"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          helperText="Type your username"
          clearable
        />
        <InputField
          label="Password"
          type="password"
          placeholder="Enter password"
          variant="filled"
        />
        <InputField
          label="Email"
          invalid
          // type="email"
          placeholder="Enter your email"
          value={Email}
          onChange={(e) => setEmail(e.target.value)}
          helperText="Please enter a valid email"
          // errorMessage="Invalid email"
          variant="outlined"
        />
      </section>

      <section className="space-y-4">
        <h1 className="text-2xl font-bold">DataTable</h1>
        <DataTable<User>
          data={users}
          columns={columns}
          selectable
          onRowSelect={setSelectedRows}
        />
        {selectedRows.length > 0 && (
          <div className="text-sm text-gray-700">
            Selected: {selectedRows.map((r) => r.name).join(", ")}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
