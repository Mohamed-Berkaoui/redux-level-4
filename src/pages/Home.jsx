import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";

function Home() {
const state=useSelector(state=>state.product)

if(state.loading){
    return <h1>loading</h1>
}
if(state.error){
    return <h1>{state.error.message}</h1>
}
  return (
    <div className="d-flex gap-4 flex-wrap justify-content-center p-4 ">
      {state.data.map((prod) => (
        <ProductCard key={prod.id} product={prod} />
      ))}
    </div>
  );
}

export default Home;
