import { useDispatch } from "react-redux";
import { deleteLeave, updateStatus } from "../features/leaveSlice";

export default function LeaveCard({leave}){

const dispatch = useDispatch()

return(

<div className="card">

<b>{leave.name}</b> - {leave.type}

<div>{leave.start} → {leave.end}</div>

<div>{leave.reason}</div>

<div>Status : {leave.status}</div>

<div style={{marginTop:10}}>

<button
className="approve"
onClick={()=>dispatch(updateStatus({id:leave.id,status:"Approved"}))}
>
Approve
</button>

<button
className="reject"
onClick={()=>dispatch(updateStatus({id:leave.id,status:"Rejected"}))}
>
Reject
</button>

<button
className="delete"
onClick={()=>dispatch(deleteLeave(leave.id))}
>
Delete
</button>

</div>

</div>

)

}