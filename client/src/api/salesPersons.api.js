import { http } from "./http.js";
function unwrap(res) {
  if (res && res.success === false && res.error) throw new Error(res.error.message);
  return res;
}
export async function listSalesPersons(params = {}) {
  const query = new URLSearchParams(params).toString();
  const res = unwrap(await http(`/api/sale-persons${query ? `?${query}` : ""}`));
  return { data: res.data, ...(res.meta || {}) };
}
export async function deleteSalesPerson(code) {
  const res = unwrap(
    await http(`/api/sale-persons/${code}`, {
      method: "DELETE",
    })
  );
  return res.success;
}
export async function createSalesPerson(payload) {
  const res = unwrap(
    await http(`/api/sale-persons`, {
      method: "POST",
      body: JSON.stringify(payload),
    })
  );
  return res.data;
}
export async function updateSalesPerson(code, payload) {
  const res = unwrap(
    await http(`/api/sale-persons/${code}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    })
  );
  return res.data;
}

export async function getSalesPerson(code) {
  const res = unwrap(
    await http(`/api/sale-persons/${code}`, {
      method: "GET",
    })
  );
  return res.data;
}