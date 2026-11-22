import {Spinner} from "react-bootstrap";

export default function LoadingContainer(){
 return(
  <div
    className= "d-flex justify-content-around align-items-center"
style={{
    height: "90vh",
    width: "100%"
  }}
>
<Spinner animation="grow" />
    <Spinner animation="grow" />
    <Spinner animation="grow" />
    <Spinner animation="grow" />
    <Spinner animation="grow" />
    </div>
 );
}
