import type {Item} from "../../../../data/transaction/transaction.type.ts";

interface Props{
  item: Item

}

export default function CheckoutTableRow({item}: Props) {
  return(
    <tr>
      <td>
        <img
          height={120}
          src={item.product.imageUrl}
        />
      </td>
      <td>{item.product.name}</td>
      <td>${item.product.price}</td>
      <td>{item.quantity}</td>
      <td>
        ${item.subtotal}
      </td>
    </tr>
  )

}