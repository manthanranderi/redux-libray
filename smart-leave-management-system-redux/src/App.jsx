import AddLeave from "./components/AddLeave";
import LeaveList from "./components/LeaveList";
import SearchFilter from "./components/SearchFilter";
import "./index.css";

export default function App(){

return(

<div className="container">

<h1 style={{textAlign:"center"}}>Smart Leave Management System</h1>

<SearchFilter/>

<AddLeave/>

<LeaveList/>

</div>

)

}