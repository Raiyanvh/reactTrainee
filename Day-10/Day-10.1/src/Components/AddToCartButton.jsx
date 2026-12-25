import { useCart } from "../hooks/useCart";

function AddToCartButton({product}) {
    const {items, addItem} = useCart();

    const inCart = items.find(
        item => item.id === product.id
    );

    function handleClick(){
        // console.log("Selected product:", product);
        addItem(product);

    }

  return (
    <button onClick={handleClick}>
        {inCart? 
            `in Cart (${inCart.quantity}) - add more` :
            "Add to cart"
        }
    </button>
  )
}

export default AddToCartButton