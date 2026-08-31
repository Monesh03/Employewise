import { ChevronLeft, ChevronRight, Edit3, Trash2, Users } from "lucide-react";
import { Avatar, Button, Spinner } from "../../../components/ui";
import {
  getEmployeeField,
  getEmployeeName,
  getInitials,
} from "../../../utils/employee";

export default function EmployeeTable({
  employees,
  total,
  loading,
  query,
  onAdd,
  onEdit,
  onDelete,
}) {
  if (loading)
    return (
      <div className="loading">
        <Spinner />
        <span>Loading your employee directory…</span>
      </div>
    );
  if (!employees.length)
    return (
      <div className="empty">
        <Users size={32} />
        <h3>{query ? "No matching employee" : "No employees yet"}</h3>
        <p>
          {query
            ? `We couldn’t find an employee with ID #${query}.`
            : "Add your first employee to get started."}
        </p>
        {!query && (
          <Button variant="contained" onClick={onAdd}>
            Add employee
          </Button>
        )}
      </div>
    );

  return (
    <>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>EMPLOYEE</th>
              <th>EMAIL ADDRESS</th>
              <th>MOBILE</th>
              <th>COUNTRY</th>
              <th aria-label="Actions"></th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>
                  <div className="employee-cell">
                    <Avatar>{getInitials(getEmployeeName(employee))}</Avatar>
                    <div>
                      <b>{getEmployeeName(employee)}</b>
                      <span>#{employee.id}</span>
                    </div>
                  </div>
                </td>
                <td>{getEmployeeField(employee, ["email"])}</td>
                <td>{getEmployeeField(employee, ["mobile", "phone"])}</td>
                <td>
                  <span className="country-chip">
                    {getEmployeeField(employee, ["country"])}
                  </span>
                </td>
                <td>
                  <div className="row-actions">
                    <button
                      aria-label={`Edit ${getEmployeeName(employee)}`}
                      onClick={() => onEdit(employee)}
                    >
                      <Edit3 size={16} />
                    </button>
                    <button
                      aria-label={`Delete ${getEmployeeName(employee)}`}
                      onClick={() => onDelete(employee)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="table-footer">
        <span>
          Showing {employees.length} of {total} employees
        </span>
        <div>
          <button disabled>
            <ChevronLeft size={16} />
          </button>
          <span className="current-page">1</span>
          <button disabled>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </>
  );
}
