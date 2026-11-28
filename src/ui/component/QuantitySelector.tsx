import {Button, Spinner, Stack} from "react-bootstrap";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faMinus, faPlus} from "@fortawesome/free-solid-svg-icons";

interface Props {
  quantity: number;
  handleQuantityMinusOne: ()=> void;
  handleQuantityPlusOne: ()=> void;
  isLoading: boolean;
}

export default function QuantitySelector({
                                           quantity,
                                           handleQuantityPlusOne,
                                           handleQuantityMinusOne,
                                           isLoading
                                         }: Props){

  return(

    <Stack direction= "horizontal">
<Button
  onClick={handleQuantityMinusOne}
  className = "me-1"
  style = {{height:30, width:30, padding:0}}
  disabled={isLoading}
>
  <FontAwesomeIcon icon={faMinus}/>
</Button>

{
  isLoading
  ? <Spinner/>
    :<div style = {{height:30, width:30, padding:0, textAlign:"center"}}> {quantity} </div>
}


  <Button
    onClick={handleQuantityPlusOne}
    className= "ms-1"
				style = {{height:30, width:30, padding:0}}
        disabled={isLoading}
>
    <FontAwesomeIcon icon={faPlus}/>
</Button>
</Stack>
)
}
