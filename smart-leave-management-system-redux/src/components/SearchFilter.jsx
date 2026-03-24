import { useDispatch } from "react-redux";
import { setSearch } from "../features/leaveSlice";

export default function SearchFilter(){

const dispatch = useDispatch()

return(

<input
className="card"
placeholder="Search Employee"
onChange={e=>dispatch(setSearch(e.target.value))}
/>

)

}