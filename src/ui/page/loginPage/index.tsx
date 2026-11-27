import {type FormEvent, useContext, useEffect, useState} from "react";
import {useRouter} from "@tanstack/react-router";
import {UserContext} from "../../../context/UserContext.ts";
import {signInWithEmailAndPassword, signInWithGoogle} from "../../../authService/FirebaseAuthServce.ts";
import {Alert, Button, Container, Form} from "react-bootstrap";
import TopNavBar from "../../component/TopNavBar.tsx";
import { GoogleLoginButton } from "react-social-login-buttons";

export default function LoginPage(){
  const router = useRouter(); /*Hook*/
  const loginUser = useContext(UserContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] =useState("");
  const [isLoginFail, setIsLoginFail] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (event: FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    setIsLoading(true);
    const  loginResult = await signInWithEmailAndPassword(email, password);
    setIsLoading(false);
    if(loginResult){
      router.history.back();

    }else{
      setIsLoginFail(true);
    }
  }
  const handleGoogleSignIn=async ()=>{

    const loginResult = await signInWithGoogle();

    if (loginResult){
      router.history.back();
    }
  }
  useEffect(()=>{
    if(loginUser){
      router.history.back();
    }
  }, [loginUser]); /*if have loginUser , then switch to previous page, therefore if login, you cant see the loginPage anymore*/
  return(
    <>
      <TopNavBar/>
      <Container>
        <Form onSubmit={handleLogin}>

          {
            isLoginFail &&
              <Alert variant="danger">
                  Invalid Email / Password
              </Alert>
          }
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(event)=> {
                setEmail(event.target.value);
              }}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              value={password}
              onChange={(event)=>{
                setPassword(event.target.value);
              }}
            />

          </Form.Group>

          <Button variant="primary" type="submit" disabled ={isLoading}>
            Submit
          </Button>

          <GoogleLoginButton onClick={handleGoogleSignIn}/>

        </Form>
      </Container>
    </>
  )
}
