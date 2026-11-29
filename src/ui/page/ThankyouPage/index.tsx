import TopNavBar from "../../component/TopNavBar.tsx";
import {useEffect, useState} from "react";
import {useNavigate} from "@tanstack/react-router";

export default  function ThankyouPage() {
 const navigate = useNavigate({from: "/thankyou/"});

  const [countDown,setCountDown] = useState(5);

  useEffect(() => {
    setTimeout(()=> {
      setCountDown((prevState) => (
        prevState - 1
      ));
    },1000)
  }, [countDown]);

  if(countDown === 0){
    void navigate({to: "/"});
  }

  return (
    <>
      <TopNavBar />
      <div className="d-flex flex-column align-items-center text-center">
        <p>Redirecting to Homepage in {countDown} seconds</p>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzrvUlVEvRGDq8ppWa0fWsJ5Hnw-GSXiFWA1JWd_BHnA&s=10"
          alt="Thank you"
          className="img-fluid"
        />
      </div>
    </>
  );


}