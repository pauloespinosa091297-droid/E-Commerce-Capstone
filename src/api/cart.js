import api from '../api.js';

export const getCart = () => {
  return api.get('/cart/get-cart');
};

export const addToCart = (productId, quantity, subtotal) => {
  return api.post('/cart/add-to-cart', {
    productId,
    quantity,
    subtotal
  });
};

export const updateCartQty = (productId, newQuantity) => {
  return api.patch('/cart/update-cart-quantity', {
    productId,
    newQuantity
  });
};

export const removeFromCart = (productId) => {
  return api.patch(`/cart/${productId}/remove-from-cart`);
};

export const clearCart = () => {
  return api.put('/cart/clear-cart');
};