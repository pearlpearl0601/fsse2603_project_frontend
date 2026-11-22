import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Row, Col } from "react-bootstrap";

import ProductCard from "./ProductCard.tsx";
import LoadingContainer from "../../../component/LoadingContainer.tsx";

import type { GetAllProductDto } from "../../../../data/product/product.type.ts";
import { getAllProduct } from "../../../../api/productApi.ts";

export default function ProductCardContainer() {
  const navigate = useNavigate({ from: "/" });

  const [dtoList, setDtoList] = useState<
    GetAllProductDto[] | undefined
  >(undefined);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDtoList = async () => {
      try {
        const responseData = await getAllProduct();

        setDtoList(responseData);
      } catch {
        void navigate({ to: "/error" });
      } finally {
        setIsLoading(false);
      }
    };

    void fetchDtoList();
  }, [navigate]);

  if (isLoading) {
    return <LoadingContainer />;
  }

  return (
    <Row className="mt-3">
      {dtoList?.map((dto) => (
        <Col
          key={dto.pid}
          className="d-flex justify-content-center my-2"
          sm={6}
          md={4}
          xl={3}
        >
          <ProductCard dto={dto} />
        </Col>
      ))}
    </Row>
  );
}