import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { employeeApi } from "../../services/employeeApi";

export const fetchEmployees = createAsyncThunk(
  "employees/fetchAll",
  employeeApi.getAll,
);
export const fetchCountries = createAsyncThunk(
  "employees/fetchCountries",
  employeeApi.getCountries,
);
export const fetchEmployeeById = createAsyncThunk(
  "employees/fetchById",
  employeeApi.getById,
);
export const createEmployee = createAsyncThunk(
  "employees/create",
  employeeApi.create,
);
export const updateEmployee = createAsyncThunk(
  "employees/update",
  ({ id, values }) => employeeApi.update(id, values),
);
export const deleteEmployee = createAsyncThunk(
  "employees/delete",
  async (id) => {
    await employeeApi.remove(id);
    return id;
  },
);

const initialState = {
  items: [],
  countries: [],
  loading: true,
  saving: false,
  error: null,
};

const employeeSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.countries = action.payload;
      })
      .addCase(fetchEmployeeById.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (employee) => String(employee.id) === String(action.payload.id),
        );
        if (index >= 0) state.items[index] = action.payload;
        else state.items.unshift(action.payload);
      })
      .addCase(createEmployee.fulfilled, (state, action) => {
        state.saving = false;
        state.items.unshift(action.payload);
      })
      .addCase(updateEmployee.fulfilled, (state, action) => {
        state.saving = false;
        const index = state.items.findIndex(
          (employee) => employee.id === action.payload.id,
        );
        if (index >= 0) state.items[index] = action.payload;
      })
      .addCase(deleteEmployee.fulfilled, (state, action) => {
        state.saving = false;
        state.items = state.items.filter(
          (employee) => employee.id !== action.payload,
        );
      })
      .addMatcher(
        (action) =>
          action.type.endsWith("/pending") &&
          /create|update|delete/.test(action.type),
        (state) => {
          state.saving = true;
        },
      )
      .addMatcher(
        (action) =>
          action.type.endsWith("/rejected") &&
          /create|update|delete/.test(action.type),
        (state, action) => {
          state.saving = false;
          state.error = action.error.message;
        },
      );
  },
});

export default employeeSlice.reducer;
