import QuantitySelector from "../../../component/QuantitySelector";
import { Button } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";
import type { CartItemDto } from "../data/cart/cart.type"; // adjust the path

interface Props {
  cartItem: CartItemDto;
}

export default function CartTableRow({ cartItem }: Props) {
  return (
    <tr>
      <td>
        <img
          height={120}
          src={cartItem.imageUrl}
          alt={cartItem.name}
        />
      </td>

      <td>{cartItem.name}</td>

      <td>${cartItem.price.toLocaleString()}</td>

      <td>
        <QuantitySelector
          quantity={cartItem.cartQuantity}
          handleQuantityMinusOne={() => {}}
          handleQuantityPlusOne={() => {}}
        />
      </td>

      <td>
        ${(cartItem.price * cartItem.cartQuantity).toLocaleString()}
      </td>

      <td>
        <Button variant="danger">
          <FontAwesomeIcon icon={faTrashCan} />
        </Button>
      </td>
    </tr>
  );
}