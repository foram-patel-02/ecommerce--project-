const STORAGE_KEYS = {
  AUTH: "ecommerce_auth",
  USERS: "ecommerce_users",
  PRODUCTS: "ecommerce_products",
  CATEGORIES: "ecommerce_categories",
  ORDERS: "ecommerce_orders",
  CART: "ecommerce_cart",
  WISHLIST: "ecommerce_wishlist",
  FEEDBACKS: "ecommerce_feedbacks",
};

export const getStorage = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    return null;
  }
};

export const setStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
};

export const removeStorage = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    return false;
  }
};

export { STORAGE_KEYS };
