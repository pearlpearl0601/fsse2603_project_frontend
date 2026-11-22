import TopNavBar from "../../component/TopNavBar.tsx";
import ProductCardContainer from "./component/ProductCardContainer.tsx";
import {Container} from "react-bootstrap";

export default function ProductListingPage(){
  return(
    <>
      <TopNavBar/>
      <Container>
        <ProductCardContainer/>
      </Container >
    </>
  )
}
