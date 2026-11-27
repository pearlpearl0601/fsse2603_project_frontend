import axios from "axios";
import {getAuthConfig} from "../authService/FirebaseAuthServce.ts";
import type { CartItemDto } from "../data/cartItem/cartItem.type.ts";

const baseUrl = "http://localhost:8080" ;

  export async function getUserCart(){
    const response = await axios.get<CartItemDto[] >(
      `${baseUrl}/cart/items`,
      /*getAuthConfig() in FirebaseAuthService.ts*/
      await getAuthConfig()
    );

    return response.data ;
  }
export async function putCartItem(pid: number, quantity: number){
  /*no return*/
  await axios.put<CartItemDto[] >(
    `${baseUrl}/cart/items/${pid}/${quantity}`,
    null,
    await getAuthConfig()
  );

}
