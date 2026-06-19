function EmployeeCard({ employee, onVerifyAccess }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-xl font-bold">{employee.name}</h2>

      <p className="text-gray-700 mt-2">Role: {employee.role}</p>
      <p className="text-gray-700">Department: {employee.department}</p>
      <p className="text-gray-700">Location: {employee.location}</p>
      <p className="text-gray-700">Employee ID: {employee.employeeId}</p>
      <p className="text-gray-700">Access Level: {employee.accessLevel}</p>

      <p className="mt-2">
        Status:{" "}
        <span
          className={
            employee.isActive
              ? "text-green-600 font-semibold"
              : "text-red-600 font-semibold"
          }
        >
          {employee.isActive ? "Active" : "Inactive"}
        </span>
      </p>

      <div className="mt-4">
        <h3 className="font-semibold">Skills:</h3>
        <div className="flex flex-wrap gap-2 mt-2">
          {employee.skills.map((skill) => (
            <span
              key={skill}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <button
        onClick={() =>
          onVerifyAccess(employee.name, employee.accessLevel)
        }
        className="mt-5 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Verify Access
      </button>
    </div>
  );
}

export default EmployeeCard;