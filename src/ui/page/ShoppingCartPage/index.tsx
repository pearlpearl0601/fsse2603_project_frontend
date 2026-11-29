import { useNavigate } from "@tanstack/react-router";
import { useContext, useEffect, useState } from "react";
import { Button, Container } from "react-bootstrap";

import { UserContext } from "../../../context/UserContext";
import { getUserCart } from "../../../api/cartItemApi";
import type {CartItemDto} from "../../../data/cartItem/cartItem.type";

import TopNavBar from "../../component/TopNavBar";
import LoadingContainer from "../../component/LoadingContainer";
import CartTable from "./component/CartTable";
import {prepareTransaction} from "../../../api/transactionApi.ts";

export default function ShoppingCartPage() {
  const navigate = useNavigate({ from: "/shoppingcart/" });
  const loginUser = useContext(UserContext);
  const [isCheckingout, setIsCheckout] = useState(false);
  const [userCartList, setUserCartList] = useState<CartItemDto[] | undefined>(
    undefined
  );
  const [isLoading, setIsLoading] = useState(true);

  const calTotal = (userCartList: CartItemDto[]) => {
    return userCartList.reduce(
      (total, cartItem) => total + cartItem.cartQuantity * cartItem.price,
      0
    );
  };

  const handleQuantityChangeByPid=(pid: number, quantity: number)=> {
    if (userCartList) {
      setUserCartList(userCartList.map((cartItem) => {
        if (cartItem.pid === pid) {
          cartItem.cartQuantity = quantity;
        }
        return cartItem;
      }));
    }
  }

  /*longer method*/
      /*const updatedUserCartList = userCartList.map((cartItem)=>{
        if(cartItem.pid === pid){
          cartItem.cartQuantity = quantity;
        }
        return cartItem;
      });
      setUserCartList(updatedUserCartList);
    }
  }*/

  const handleDeleteByPid = (pid: number) => {
    if(userCartList){
      setUserCartList(
        userCartList.filter((cartItem)=>(
          cartItem.pid !==pid //if pid is not equal to pid, then return true
        ))
      )
    }

  }

  const handleCheckoutClick = async () => {
    setIsCheckout(true);
    const responseData = await prepareTransaction();
    navigate({
      to: "/checkout/$transactionId",
      params: {transactionId: responseData.tid.toString()}
    });
  }

  useEffect(() => {
    const fetchUserCart = async () => {
      const responseData = await getUserCart();
      setUserCartList(responseData);
      setIsLoading(false);
    };

    if (loginUser) {
      void fetchUserCart();
    } else if (loginUser === null) {
      void navigate({ to: "/login/login" });
    }
  }, [loginUser, navigate]);

  return (
    <>
      <TopNavBar />

      <Container>
        <h1>Shopping Cart</h1>

        {userCartList && !isLoading ? (
          <>
            <CartTable
              userCartList={userCartList}
              handleQuantityChangeByPid={handleQuantityChangeByPid}
              handleDeleteByPid={handleDeleteByPid}
            />

            <h2>
              Total: ${calTotal(userCartList).toLocaleString()}
            </h2>

            <Button
              variant="success"
              disabled={isCheckingout}
              onClick={handleCheckoutClick}
            >
              Confirm Payment
            </Button>
          </>
        ) : (
          <LoadingContainer />
        )}
      </Container>
    </>
  );
}