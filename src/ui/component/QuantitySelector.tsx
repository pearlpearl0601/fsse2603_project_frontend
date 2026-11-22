import {Button, Stack} from "react-bootstrap";

interface Props {
  quantity: number
  handleQuantityMinusOne: ()=> void
  handleQuantityPlusOne: ()=> void
}

export default function QuantitySelector({
                                           quantity, handleQuantityPlusOne, handleQuantityMinusOne

                                         }: Props){

  return(

    <Stack direction= "horizontal">
<Button
  onClick={handleQuantityMinusOne}
  className = "me-1"  /*me = margin end*/
  style = {{height:30, width:30, padding:0}}
> -
</Button>

  <div style = {{height:30, width:30, padding:0, textAlign:"center"}}> {quantity} </div>

  <Button
    onClick={handleQuantityPlusOne}
    className= "ms-1"
				style = {{height:30, width:30, padding:0}}
> +
</Button>
</Stack>
)
}
