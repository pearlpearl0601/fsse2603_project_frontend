import CheckoutTable from "./component/CheckoutTable.tsx";
import {Button, Container} from "react-bootstrap";
import {useContext, useEffect, useState} from "react";
import type {TransactionDto} from "../../../data/transaction/transaction.type.ts";
import LoadingContainer from "../../component/LoadingContainer.tsx";
import {useNavigate, useParams} from "@tanstack/react-router";
import {getTransactionByTid, processTransactionByTid, successTransactionByTid} from "../../../api/transactionApi.ts";
import {UserContext} from "../../../context/UserContext.ts";

export default function CheckoutPage() {
  const navigate = useNavigate({from: "/checkout/$transactionId"});

  const {transactionId} = useParams({from: "/checkout/$transactionId"});

  const loginUser = useContext(UserContext);

  const[transactionDto, setTransactionDto] = useState<TransactionDto | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [isPaying, setIsPaying] = useState(false);

  const handlePayClick = async ()=>{
    setIsPaying(true);
    await processTransactionByTid(transactionId);
    await successTransactionByTid(transactionId);
    void navigate({to: "/thankyou/"});
  }

  useEffect(() => {
    const fetchTransaction = async ()=>{
      const responseData = await getTransactionByTid(transactionId);
      setTransactionDto(responseData);
      setIsLoading(false);
    }
    if(loginUser) {
      void fetchTransaction();
    }else if(loginUser === null){
      void ({to: "/login/login" })
    }
    }, [loginUser]);

  return(
    
    <Container>
      <h1>Checkout</h1>
      {
 transactionDto && !isLoading
   ?(
      <>
        <CheckoutTable transactionDto={transactionDto}/>
        <h1>Total: ${transactionDto.total}</h1>
        <Button
          variant={"success"}
          disabled={isPaying}
          onClick={handlePayClick}
        >
          <h4>Confirm Payment</h4>

        </Button>
      </>
   ):(
        <LoadingContainer/>
     )
      }

    </Container>
  )
}
