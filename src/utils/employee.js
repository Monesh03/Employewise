export const EMPTY_EMPLOYEE = {
  name: "",
  email: "",
  mobile: "",
  country: "",
  state: "",
  district: "",
};

export function getEmployeeName(employee = {}) {
  return (
    employee.name ||
    employee.fullName ||
    `${employee.firstName || ""} ${employee.lastName || ""}`.trim() ||
    "Unnamed employee"
  );
}

export function getEmployeeField(employee, names) {
  return names.map((name) => employee[name]).find(Boolean) || "—";
}

export function getInitials(name = "") {
  return (
    name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "EM"
  );
}

export function validateEmployee(values) {
  const errors = {};
  if (values.name.trim().length < 2)
    errors.name = "Enter at least 2 characters";
  if (!/^\S+@\S+\.\S+$/.test(values.email))
    errors.email = "Enter a valid email address";
  if (!/^[0-9+\-()\s]{7,18}$/.test(values.mobile))
    errors.mobile = "Enter a valid mobile number";
  ["country", "state", "district"].forEach((key) => {
    if (!values[key]?.trim()) errors[key] = "This field is required";
  });
  return errors;
}
