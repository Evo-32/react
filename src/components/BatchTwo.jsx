import { useState } from "react";
import useFetch from "./useFetch";

export default function BatchTwo() {
  const { data, error, loading } = useFetch(
    "https://jsonplaceholder.typicode.com/users "
  );

  const [selectedUser, setSelectedUser] = useState(null);

  if (loading) return <p>Loading.....</p>;
  if (error) return <p>Error.....{error.message}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Employees</h1>

      {/* LIST */}
      {data?.map((ele) => (
        <p
          key={ele.id || ele.employee_name}
          onClick={() => setSelectedUser(ele)}
          style={{
            cursor: "pointer",
            padding: "8px",
            margin: "5px 0",
            background:
              selectedUser?.id === ele.id ? "#cce5ff" : "#f0f0f0",
            fontWeight:
              selectedUser?.id === ele.id ? "bold" : "normal",
            borderRadius: "5px",
          }}
        >
          {ele.employee_name}
        </p>
      ))}

      {/* DETAILS */}
      {selectedUser && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid black",
            borderRadius: "8px",
          }}
        >
          <h2>Employee Details</h2>
          <p><b>Name:</b> {selectedUser.employee_name}</p>
          <p><b>Age:</b> {selectedUser.employee_age}</p>
          <p><b>Salary:</b> {selectedUser.employee_salary}</p>

          <button onClick={() => setSelectedUser(null)}>
            Close
          </button>
        </div>
      )}
    </div>
  );
}