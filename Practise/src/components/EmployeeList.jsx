import EmployeeCard from "./EmployeeCard";

function EmployeeList({ employees, onVerifyAccess }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          employee={employee}
          onVerifyAccess={onVerifyAccess}
        />
      ))}
    </div>
  );
}

export default EmployeeList;