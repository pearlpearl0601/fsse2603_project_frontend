import {Table} from "react-bootstrap";
import CheckoutTableRow from "./CheckoutTableRow.tsx";
import type {TransactionDto} from "../../../../data/transaction/transaction.type.ts";

interface Props{
  transactionDto: TransactionDto
}

export default function CheckoutTable({transactionDto}:Props) {
  return(
    <Table className="align-middle">
      <thead>
      <tr>
        <th></th>
        <th>Name</th>
        <th>Unit Price</th>
        <th>Quantity</th>
        <th>Sub-total</th>
      </tr>
      </thead>

      <tbody>

      {
        transactionDto.items.map((item) => (
          <CheckoutTableRow item={item} />

      ))
      }
      </tbody>
    </Table>
  )
}