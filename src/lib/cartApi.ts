// cartapi

const BASE_URL = "https://ecommerce.routemisr.com/api/v1/cart";

async function request(path = "", method = "GET", body?: object) {
  const token = localStorage.getItem("token"); // change this if you store the token elsewhere
  if (!token) throw new Error("Please sign in first");

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json", token },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message ?? "Request failed");
  if (method !== "GET") window.dispatchEvent(new Event("cart-updated")); // refresh the navbar badge
  return data;
}

export const getCart = () => request();
export const addToCart = (productId: string) => request("", "POST", { productId });
export const updateCount = (productId: string, count: number) =>
  request(`/${productId}`, "PUT", { count });
export const removeItem = (productId: string) => request(`/${productId}`, "DELETE");
export const clearCart = () => request("", "DELETE");