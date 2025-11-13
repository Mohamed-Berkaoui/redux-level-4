import { Button, Card } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { addToCartActionCreator } from "../redux/cart/actions";

function ProductCard({product}) {

    const dispatch=useDispatch()    

    function handleAddToCart(){
        dispatch(addToCartActionCreator(product))
        alert("added to cart")
    }
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={product.image} height={150} />
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>
          {product.price}
        </Card.Text>
        <Button variant="primary" onClick={handleAddToCart}>add to cart</Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
