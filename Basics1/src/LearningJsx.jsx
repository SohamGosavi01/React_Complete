function LearningJsx() {
  const name = "Soham";
  const role = "Frontend Developer";
  const department = "Web Development";
  const employeeId = "EMP-1024";
  const accessLevel = "Admin";

  function verifyAccess() {
    alert(`Access verified for ${name}`);
  }

  return (
    <>
      <h1>Employee Access Card</h1>

      <p>Name: {name}</p>
      <p>Role: {role}</p>
      <p>Department: {department}</p>
      <p>Employee ID: {employeeId}</p>
      <p>Access Level: {accessLevel}</p>

      <button onClick={verifyAccess}>Verify Access</button>
    </>
  );
}

export default LearningJsx;