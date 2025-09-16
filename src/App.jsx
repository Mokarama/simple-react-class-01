import { Suspense} from "react";
import "./App.css";
import Users from "./Users";
import Batsman from "./Batsman";
import Friends from "./Friends";


// const fetchUsers =fetch('https://dummyjson.com/users/search?q=John')
// .then(res=>res.json())


const fetchFriends = async()=>{
  const res =await fetch('https://jsonplaceholder.typicode.com/comments');
  return res.json();
}


function App() {
   const friendspromise =fetchFriends();

  return (
    <>
   {/* <Suspense fallback={<h3>Loading...</h3>}>
         <Users fetchUsers={fetchUsers}></Users>
   </Suspense> */}

     
    <Suspense fallback={<h3>Friends are coming..</h3>}>
       <Friends friendspromise={friendspromise}></Friends>
    </Suspense>



    <Batsman></Batsman>
    
      <h1>Vite + React</h1>
   
    </>
  );
}

export default App;
