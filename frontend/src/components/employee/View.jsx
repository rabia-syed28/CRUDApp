import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/authContext";

const View = () => {
  const { user, loading } = useAuth();
  const [employee, setEmployee] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (loading || !user?._id) return;

    const fetchEmployee = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/employee/${user._id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          },
        );

        if (res.data.success) {
          setEmployee(res.data.employee);
        }
      } catch (err) {
        setError("Failed to load employee details");
      }
    };

    fetchEmployee();
  }, [user, loading]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <>
      {employee ? (
        <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md">
          <h2 className="text-2xl font-bold mb-8 text-center">
            Employee Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <img
                src={`http://localhost:5000/${employee.userId?.profileImage}`}
                alt="Profile"
                className="rounded-full border w-72 h-72"
              />
            </div>

            <div>
              <p>
                <b>Name:</b> {employee.userId?.name}
              </p>
              <p>
                <b>Employee ID:</b> {employee.employeeId}
              </p>
              <p>
                <b>DOB:</b> {new Date(employee.dob).toLocaleDateString()}
              </p>
              <p>
                <b>Gender:</b> {employee.gender}
              </p>
              <p>
                <b>Department:</b> {employee.department?.dep_name}
              </p>
              <p>
                <b>Marital Status:</b> {employee.maritalStatus}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div>Loading employee...</div>
      )}
    </>
  );
};

export default View;
