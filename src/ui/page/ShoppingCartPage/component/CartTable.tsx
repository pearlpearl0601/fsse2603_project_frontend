import { Table } from "react-bootstrap";
import CartTableRow from "./CartTableRow";
import type { CartItemDto } from "../data/cartItem/cartItem.type"; // adjust the path if needed

interface Props {
  userCartList: CartItemDto[];
  handleQuantityChangeByPid: (pid:number, quantity: number)=> void; /*need to put in son too*/
  handleDeleteByPid : (pid: number)=> void;
}

export default function CartTable({ userCartList,
                                    handleQuantityChangeByPid,
                                    handleDeleteByPid
                                  }: Props) {
  return (
    <Table className="align-middle">
      <thead>
      <tr>
        <th></th>
        <th>Name</th>
        <th>Unit Price</th>
        <th></th>
        <th>Sub-total</th>
        <th></th>
      </tr>
      </thead>

      <tbody>
      {userCartList.map((cartItem) => (
        <CartTableRow
          key={cartItem.pid}
          cartItem={cartItem}
          handleQuantityChangeByPid={handleQuantityChangeByPid}
          handleDeleteByPid={handleDeleteByPid}
        />
      ))}
      </tbody>
    </Table>
  );
}
