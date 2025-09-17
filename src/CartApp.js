import React, { useState } from 'react';

const products = [
  { name: "Sách", price: 10000 },
  { name: "Bút", price: 5000 },
  { name: "Vở", price: 7000 },
];

function CartApp() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => setCart([...cart, product]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h3>Sản phẩm</h3>
      {products.map((p, i) => (
        <div key={i}>
          {p.name} - {p.price}₫
          <button onClick={() => addToCart(p)}>Thêm vào giỏ</button>
        </div>
      ))}
      <h3>Giỏ hàng</h3>
      <ul>
        {cart.map((item, i) => (
          <li key={i}>{item.name} - {item.price}₫</li>
        ))}
      </ul>
      <p>Tổng tiền: {total}₫</p>
    </div>
  );
}


export default CartApp;
