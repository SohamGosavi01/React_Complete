import { useEffect, useState } from "react";
import EmployeeList from "./components/EmployeeList";

function App() {
  const [companyName, setCompanyName] = useState("");
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetch("/data/company_employees.json")
      .then(function(response) {
        response.json()
      })
      .then((data) => {
        setCompanyName(data.company);
        setEmployees(data.employees);
      });
  }, []);

  function handleVerifyAccess(employeeName, accessLevel) {
    alert(`${employeeName} has ${accessLevel} access`);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">
        {companyName} Employee Dashboard
      </h1>

      <EmployeeList
        employees={employees}
        onVerifyAccess={handleVerifyAccess}
      />
    </div>
  );
}

export default App;