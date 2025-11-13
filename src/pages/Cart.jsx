import { useSelector } from "react-redux";

function Cart() {

    const cart =useSelector(state=>state.cart)
  return (
    <div className="cart">
      {cart.map((item) => (
        <div className="cart-item" key={item.product.id}>
          <h6>{item.product.title}</h6>

          <p>{item.qty}</p>
          <button>delete</button>
        </div>
      ))}
    </div>
  );
}

export default Cart;
