import { Table } from "react-bootstrap";
import CartTableRow from "./CartTableRow";
import type { CartItemDto } from "../data/cartItem/cartItem.type"; // adjust the path if needed

interface Props {
  userCartList: CartItemDto[];
}

export default function CartTable({ userCartList }: Props) {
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
        />
      ))}
      </tbody>
    </Table>
  );
}
