import {useContext, useEffect, useState} from "react";
import { useNavigate, useParams } from "@tanstack/react-router";
import {Button, Container, Spinner, Stack} from "react-bootstrap";

import { getProductByPid } from "../../../api/productApi.ts";
import TopNavBar from "../../component/TopNavBar.tsx";
import QuantitySelector from "../../component/QuantitySelector.tsx";
import LoadingContainer from "../../component/LoadingContainer.tsx";
import {UserContext} from "../../../context/UserContext.ts";

import type { ProductDto } from "../../../data/product/product.type.ts";
import { putCartItem } from "../../../api/cartItemApi";


export default function ProductDetailPage() {
  const { productId } = useParams({
    from: "/products/$productId",
  });

  const navigate = useNavigate({
    from: "/products/$productId",
  });

  const [productDto, setProductDto] = useState<
    ProductDto | undefined
  >(undefined);

  const [isLoading, setIsLoading] = useState(true);

  const [quantity, setQuantity] = useState(1);

  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isSuccessAddToCart, setIsSuccessAddToCart] = useState(false);

  const loginUser = useContext(UserContext);

  const handleQuantityMinusOne = () => {
    if (quantity > 1) {
      setQuantity((prevState) => prevState - 1);
    }
  };

  const handleQuantityPlusOne = () => {
    if (productDto && quantity < productDto.stock) {
      setQuantity((prevState) => prevState + 1);
    }
  };

  const handleAddToCart = async () => {
    if(loginUser === null) {
      void navigate({to: "/login/login"});
    }

      if( productDto && loginUser){
        setIsAddingToCart(true);
        await putCartItem(productDto.pid,quantity);
        setIsAddingToCart(false);
        setIsSuccessAddToCart(true);
        setTimeout(()=>{
          setIsSuccessAddToCart(false);
        }, 3000);
      }
    }

    useEffect(() => {
    const fetchProductByPid = async () => {
      try {
        const responseData = await getProductByPid(productId);

        setProductDto(responseData);
        setIsLoading(false);
        //document.title = responseData.name;
      } catch {
        void navigate({ to: "/error" });
      }
    }

    void fetchProductByPid();
  }, [productId, navigate]);

  if (isLoading) {
    return <LoadingContainer/>;
  }

  if (!productDto) {
    return null;
  }

  return (
    <>
      <TopNavBar />

      <Container className="mb-5">
        <img
          style={{
            height: "200px",
            objectFit: "contain",
          }}
          src={productDto.imageUrl}
          alt={productDto.name}
        />

        <h3>{productDto.name}</h3>

        <h5>
          ${productDto.price.toLocaleString()}
        </h5>

        <h5 style={{ whiteSpace: "pre-line" }}>
          {productDto.description}
        </h5>

        <Stack direction="horizontal">
          <QuantitySelector
            quantity={quantity}
            handleQuantityMinusOne={handleQuantityMinusOne}
            handleQuantityPlusOne={handleQuantityPlusOne}
            isLoading={false}
          />

          {
            isSuccessAddToCart
            ?(
              <Button variant="success" className="ms-3" disabled={true}>Added to cart</Button>
              ):(

          <Button
            className="ms-3"
            disabled={productDto.stock <= 0}
            onClick={handleAddToCart}
          >
          {isAddingToCart ? <Spinner/>: "Add to Cart"}
          </Button>
              )
          }
        </Stack>

      </Container>
    </>
  );
}