import { useEffect, useMemo, useState } from "react";
import { Provider, useDispatch, useSelector } from "react-redux";
import {
  ChevronRight,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  Users,
  X,
} from "lucide-react";
import {
  Alert,
  Avatar,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogText,
  DialogTitle,
  IconButton,
} from "./components/ui";
import EmployeeForm from "./features/employees/components/EmployeeForm";
import EmployeeTable from "./features/employees/components/EmployeeTable";
import {
  createEmployee,
  deleteEmployee,
  fetchCountries,
  fetchEmployeeById,
  fetchEmployees,
  updateEmployee,
} from "./features/employees/employeeSlice";
import { store } from "./store";
import { getEmployeeField, getEmployeeName } from "./utils/employee";
import "./App.css";

function Sidebar({ employeeCount }) {
  return (
    <div className="sidebar-content">
      <div className="brand">
        <span className="brand-mark">e</span>
        <span>
          employ<span>wise</span>
        </span>
      </div>
      <div className="nav-label">WORKSPACE</div>
      <a className="nav-link active" href="#dashboard">
        <LayoutDashboard size={18} />
        Overview
      </a>
      <a className="nav-link" href="#employees">
        <Users size={18} />
        Employees <span className="count-badge">{employeeCount}</span>
      </a>
      <div className="sidebar-footer">
        <div className="help-card">
          <b>Need help?</b>
          <span>Visit our help center</span>
          <ChevronRight size={16} />
        </div>
        <div className="profile">
          <Avatar
            style={{
              width: 34,
              height: 34,
              background: "#dbeafe",
              color: "#2563eb",
              fontSize: 13,
            }}
          >
            AM
          </Avatar>
          <div>
            <b>Alex Morgan</b>
            <small>Administrator</small>
          </div>
          <MoreHorizontal size={18} />
        </div>
      </div>
    </div>
  );
}

function Dashboard() {
  const dispatch = useDispatch();
  const { items, countries, loading, saving, error } = useSelector(
    (state) => state.employees,
  );
  const [query, setQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);
  const [notice, setNotice] = useState(null);
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    dispatch(fetchEmployees());
    dispatch(fetchCountries());
  }, [dispatch]);
  useEffect(() => {
    if (!notice) return undefined;
    const timeout = setTimeout(() => setNotice(null), 3500);
    return () => clearTimeout(timeout);
  }, [notice]);

  const visibleEmployees = useMemo(
    () =>
      query
        ? items.filter((employee) => String(employee.id) === query.trim())
        : items,
    [items, query],
  );
  const countryCount = useMemo(
    () =>
      new Set(items.map((employee) => getEmployeeField(employee, ["country"])))
        .size,
    [items],
  );

  const openCreateForm = () => {
    setSelectedEmployee(null);
    setIsFormOpen(true);
  };
  const openEditForm = (employee) => {
    setSelectedEmployee(employee);
    setIsFormOpen(true);
  };
  const handleSearch = async (event) => {
    if (event.key !== "Enter" || !query.trim()) return;
    const result = await dispatch(fetchEmployeeById(query.trim()));
    if (fetchEmployeeById.rejected.match(result))
      setNotice({ type: "error", text: `No employee found with ID #${query}` });
  };
  const handleSave = async (values) => {
    const action = selectedEmployee
      ? updateEmployee({ id: selectedEmployee.id, values })
      : createEmployee(values);
    const result = await dispatch(action);
    if (!result.error) {
      setIsFormOpen(false);
      setNotice({
        type: "success",
        text: selectedEmployee
          ? "Employee updated successfully"
          : "Employee added successfully",
      });
    }
  };
  const handleDelete = async () => {
    const result = await dispatch(deleteEmployee(employeeToDelete.id));
    if (!result.error)
      setNotice({ type: "success", text: "Employee deleted successfully" });
    setEmployeeToDelete(null);
  };

  return (
    <div className="shell">
      <aside className="sidebar">
        <Sidebar employeeCount={items.length} />
      </aside>
      {isNavOpen && (
        <div
          className="drawer-backdrop"
          onMouseDown={() => setIsNavOpen(false)}
        >
          <aside
            className="mobile-sidebar"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <Sidebar employeeCount={items.length} />
          </aside>
        </div>
      )}
      <main>
        <header className="topbar">
          <IconButton
            className="mobile-menu"
            onClick={() => setIsNavOpen(true)}
          >
            <Menu />
          </IconButton>
          <div className="crumb">
            Workspace <ChevronRight size={15} /> <b>Employees</b>
          </div>
          <div className="top-actions">
            <span className="date">Monday, March 24</span>
            <Avatar
              style={{
                width: 32,
                height: 32,
                background: "#111827",
                color: "white",
                fontSize: 12,
              }}
            >
              AM
            </Avatar>
          </div>
        </header>
        <div className="page">
          <div className="hero">
            <div>
              <span className="eyebrow">PEOPLE DIRECTORY</span>
              <h1>Employees</h1>
              <p>Manage and keep track of everyone in your organization.</p>
            </div>
            <Button
              variant="contained"
              startIcon={<Plus size={18} />}
              onClick={openCreateForm}
            >
              Add employee
            </Button>
          </div>
          <section className="stats">
            <div className="stat-card">
              <span className="stat-icon blue">
                <Users size={20} />
              </span>
              <div>
                <small>TOTAL EMPLOYEES</small>
                <strong>{items.length}</strong>
                <em>Active directory</em>
              </div>
            </div>
            <div className="stat-card">
              <span className="stat-icon green">
                <LayoutDashboard size={20} />
              </span>
              <div>
                <small>COUNTRIES</small>
                <strong>{countryCount}</strong>
                <em>Across your team</em>
              </div>
            </div>
            <div className="stat-note">
              <span>Directory status</span>
              <b>
                <i />
                Up to date
              </b>
            </div>
          </section>
          <section className="table-card" id="employees">
            <div className="table-toolbar">
              <div>
                <h2>All employees</h2>
                <p>{items.length} people in your workspace</p>
              </div>
              <div className="search-wrap">
                <Search size={18} />
                <input
                  aria-label="Search employee by ID"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={handleSearch}
                  placeholder="Search by employee ID…"
                />
                {query && (
                  <button
                    aria-label="Clear search"
                    onClick={() => setQuery("")}
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>
            {error && (
              <Alert severity="error" className="inline-alert">
                {error}{" "}
                <Button onClick={() => dispatch(fetchEmployees())}>
                  Retry
                </Button>
              </Alert>
            )}
            <EmployeeTable
              employees={visibleEmployees}
              total={items.length}
              loading={loading}
              query={query}
              onAdd={openCreateForm}
              onEdit={openEditForm}
              onDelete={setEmployeeToDelete}
            />
          </section>
        </div>
      </main>
      <EmployeeForm
        open={isFormOpen}
        employee={selectedEmployee}
        countries={countries}
        saving={saving}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSave}
      />
      <Dialog
        open={Boolean(employeeToDelete)}
        onClose={() => setEmployeeToDelete(null)}
      >
        <DialogTitle>Delete employee?</DialogTitle>
        <DialogContent>
          <DialogText>
            This will permanently remove{" "}
            <b>{employeeToDelete && getEmployeeName(employeeToDelete)}</b> from
            the directory. This action cannot be undone.
          </DialogText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEmployeeToDelete(null)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={handleDelete}
            disabled={saving}
          >
            Delete employee
          </Button>
        </DialogActions>
      </Dialog>
      {notice && (
        <div className="snackbar">
          <Alert severity={notice.type}>{notice.text}</Alert>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <Dashboard />
    </Provider>
  );
}
