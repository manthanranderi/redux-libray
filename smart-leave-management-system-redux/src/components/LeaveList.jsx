import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchLeaves } from "../features/leaveSlice";
import LeaveCard from "./leavecard";

export default function LeaveList(){

const dispatch = useDispatch()

const {leaves,search} = useSelector(s=>s.leave)

useEffect(()=>{

dispatch(fetchLeaves())

},[dispatch])

const filtered = leaves.filter(l=>
l.name?.toLowerCase().includes(search.toLowerCase())
)

return(

<div>

<h3>Leave Records</h3>

{filtered.map(l=>(
<LeaveCard key={l.id} leave={l}/>
))}

</div>

)

}