import { useEffect, useState } from "react";
import { X } from "lucide-react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
} from "../../../components/ui";
import {
  EMPTY_EMPLOYEE,
  getEmployeeField,
  getEmployeeName,
  validateEmployee,
} from "../../../utils/employee";

const fields = [
  ["name", "Full name", "e.g. Alex Morgan"],
  ["email", "Email address", "alex@company.com"],
  ["mobile", "Mobile number", "+1 555 000 0000"],
  ["state", "State", "e.g. California"],
  ["district", "District", "e.g. San Francisco"],
];

export default function EmployeeForm({
  open,
  employee,
  countries,
  saving,
  onClose,
  onSave,
}) {
  const [values, setValues] = useState(EMPTY_EMPLOYEE);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setValues(
      employee
        ? {
            ...EMPTY_EMPLOYEE,
            ...employee,
            name: getEmployeeName(employee),
            mobile: getEmployeeField(employee, ["mobile", "phone"]).replace(
              "—",
              "",
            ),
          }
        : EMPTY_EMPLOYEE,
    );
    setErrors({});
  }, [employee, open]);

  const handleChange = (event) =>
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  const handleSubmit = () => {
    const nextErrors = validateEmployee(values);
    setErrors(nextErrors);
    if (!Object.keys(nextErrors).length) onSave(values);
  };

  return (
    <Dialog open={open} onClose={onClose} className="employee-dialog">
      <DialogTitle>
        {employee ? "Edit employee" : "Add new employee"}
        <IconButton onClick={onClose} className="dialog-close">
          <X size={20} />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <p className="dialog-subtitle">
          {employee
            ? "Update the employee details below."
            : "Add the details to create an employee profile."}
        </p>
        <div className="form-grid">
          {fields.map(([name, label, placeholder]) => (
            <TextField
              key={name}
              name={name}
              label={label}
              placeholder={placeholder}
              value={values[name]}
              onChange={handleChange}
              error={Boolean(errors[name])}
              helperText={errors[name]}
            />
          ))}
          <div>
            <label className="select-label" htmlFor="country">
              Country
            </label>
            <select
              id="country"
              name="country"
              value={values.country}
              onChange={handleChange}
              className={`select ${errors.country ? "invalid" : ""}`}
            >
              <option value="">Select country</option>
              {countries.map((country) => (
                <option
                  key={country.id || country.name}
                  value={country.name || country.country}
                >
                  {country.name || country.country}
                </option>
              ))}
            </select>
            {errors.country && (
              <span className="field-error">{errors.country}</span>
            )}
          </div>
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit} disabled={saving}>
          {saving ? "Saving…" : employee ? "Save changes" : "Create employee"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
