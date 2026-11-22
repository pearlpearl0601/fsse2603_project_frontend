import TopNavBar from "../../component/TopNavBar.tsx";

export default function ErrorPage(){
  return(
    <>
    <TopNavBar/>
    <div
      className = "d-flex justify-content-center align-item-center"
      style={{
      height: "90vh"
    }}
      >
    <img src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZbRe3PTMmazw0X066QcuVtZR14dKtROTamFWOyIzWpw&s=10"
         width={600}
    />
    </div>
</>
)
}
