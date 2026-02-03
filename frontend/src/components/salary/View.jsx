import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/authContext";

const View = () => {
  const { user, loading } = useAuth();
  const [salaries, setSalaries] = useState([]);
  const [filteredSalaries, setFilteredSalaries] = useState([]);

  useEffect(() => {
    if (loading || !user?._id) return;

    const fetchSalaries = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/salary/${user._id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          },
        );

        if (res.data.success) {
          setSalaries(res.data.salary);
          setFilteredSalaries(res.data.salary);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchSalaries();
  }, [user, loading]);

  const filterSalaries = (q) => {
    const filtered = salaries.filter((s) =>
      s.employeeId.employeeId.toLowerCase().includes(q.toLowerCase()),
    );
    setFilteredSalaries(filtered);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="overflow-x-auto p-5">
      <h2 className="text-2xl font-bold mb-6 text-center">Salary History</h2>

      <div className="flex justify-end mb-3">
        <input
          type="text"
          placeholder="Search by Employee ID"
          className="border px-2 py-1 rounded"
          onChange={(e) => filterSalaries(e.target.value)}
        />
      </div>

      {filteredSalaries.length > 0 ? (
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100">
            <tr>
              <th>S.No</th>
              <th>Emp ID</th>
              <th>Salary</th>
              <th>Allowance</th>
              <th>Deductions</th>
              <th>Total</th>
              <th>Pay Date</th>
            </tr>
          </thead>
          <tbody>
            {filteredSalaries.map((salary, i) => (
              <tr key={salary._id}>
                <td>{i + 1}</td>
                <td>{salary.employeeId.employeeId}</td>
                <td>{salary.basicSalary}</td>
                <td>{salary.allowances}</td>
                <td>{salary.deductions}</td>
                <td>{salary.netSalary}</td>
                <td>{new Date(salary.payDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="text-center mt-10">No salary records found.</div>
      )}
    </div>
  );
};

export default View;
