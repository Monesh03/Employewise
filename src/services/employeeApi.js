const API_ROOT = "https://669b3f09276e45187d34eb4e.mockapi.io/api/v1";
const EMPLOYEES_URL = `${API_ROOT}/employee`;
const COUNTRIES_URL = `${API_ROOT}/country`;

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? "Employee not found."
        : "Unable to reach the service. Please try again.",
    );
  }
  return response.json();
}

function withJsonBody(method, values) {
  return {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  };
}

export const employeeApi = {
  getAll: () => request(EMPLOYEES_URL),
  getById: (id) => request(`${EMPLOYEES_URL}/${id}`),
  create: (values) => request(EMPLOYEES_URL, withJsonBody("POST", values)),
  update: (id, values) =>
    request(`${EMPLOYEES_URL}/${id}`, withJsonBody("PUT", values)),
  remove: (id) => request(`${EMPLOYEES_URL}/${id}`, { method: "DELETE" }),
  getCountries: () => request(COUNTRIES_URL),
};
