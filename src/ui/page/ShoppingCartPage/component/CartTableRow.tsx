import QuantitySelector from "../../../component/QuantitySelector";
import { Button } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";
import type { CartItemDto } from "../../../../data/cartItem/cartItem.type";
import {deleteCartItem, patchCartItemQuantity} from "../../../../api/cartItemApi.ts";
import {useState} from "react"; // adjust the path

interface Props {
  cartItem: CartItemDto;
  handleQuantityChangeByPid: (pid:number, quantity: number)=> void;
  handleDeleteByPid : (pid: number)=> void;
}


export default function CartTableRow({ cartItem,
                                       handleQuantityChangeByPid,
                                       handleDeleteByPid
                                      }: Props) {
  const [isQuantityChanging, setIsQuantityChanging] = useState(false);
  const [isDeleting, setIsDeleting]= useState(false);

  const handleMinusOneClick = async() => {
    if(cartItem.cartQuantity <=1){
      return;
    }

    setIsQuantityChanging(true);
    await patchCartItemQuantity(cartItem.pid, cartItem.cartQuantity-1);
    handleQuantityChangeByPid(cartItem.pid, cartItem.cartQuantity-1);
    setIsQuantityChanging(false);
  }

  const handlePlusOneClick = async() => {
    if(cartItem.cartQuantity >= cartItem.stock){
      return;
    }

    setIsQuantityChanging(true);
    await patchCartItemQuantity(cartItem.pid, cartItem.cartQuantity+1);
    handleQuantityChangeByPid(cartItem.pid, cartItem.cartQuantity+1);
    setIsQuantityChanging(false);
  }

  const handleDeleteClick = async() => {
    setIsDeleting(true);
    await deleteCartItem(cartItem.pid);
    handleDeleteByPid(cartItem.pid);
    setIsDeleting(false);
  }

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
          handleQuantityMinusOne={handleMinusOneClick}
          handleQuantityPlusOne={handlePlusOneClick}
          isLoading={isQuantityChanging}
        />
      </td>

      <td>
        ${(cartItem.price * cartItem.cartQuantity).toLocaleString()}
      </td>

      <td>
        <Button variant="danger" disabled={isDeleting} onClick={handleDeleteClick}>
          <FontAwesomeIcon icon={faTrashCan} />
        </Button>
      </td>
    </tr>
  );
}