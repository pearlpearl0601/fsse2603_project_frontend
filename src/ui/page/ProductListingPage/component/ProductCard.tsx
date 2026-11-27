import {Button, Card} from "react-bootstrap";
import type {GetAllProductDto} from "../../../../data/product/product.type.ts";
import {Link} from "@tanstack/react-router";

interface Props{
  dto: GetAllProductDto
}
/*<Card.Img variant="top" src={dto.imageUrl} height={120}/>*/
export default function ProductCard({dto}: Props){
  return(
    <Card style={{ width: "18rem", height: "100%" }}>
      <div
        style = {{
          width: "100%",
          height: 240,
          backgroundSize: "contain",
          /*  {} (外層)：JavaScript Object , ` `：Template Literal 字串 ,  ${}：把變數值放進字串*/
          backgroundImage: `url(${dto.imageUrl})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center"
        }}
      >
      </div>
      <Card.Body>
        <Card.Title style={{height: "4rem"}}>{dto.name}</Card.Title>
        <Card.Text>
          ${dto.price.toLocaleString()}<br/>
          {dto.hasStock ? (
            <span className="text-success">✔ In Stock</span>
          ) : (
            <span className="text-danger">✘ Out of Stock</span>
          )}
      </Card.Text>
      <Link
        to ={"/products/$productId"}
        params={{
          productId: dto.pid.toString()
        }}
      >
        <Button variant="primary">Detail</Button>
      </Link>
    </Card.Body>
</Card>
)

}
