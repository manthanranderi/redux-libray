import { useState } from "react";
import { useDispatch } from "react-redux";
import { addLeave } from "../features/leaveSlice";

export default function AddLeave(){

const dispatch = useDispatch()

const [form,setForm] = useState({
name:"",
type:"Sick",
start:"",
end:"",
reason:""
})

const submit=(e)=>{

e.preventDefault()

dispatch(addLeave(form))

setForm({
name:"",
type:"Sick",
start:"",
end:"",
reason:""
})

}

return(

<form onSubmit={submit} className="card">

<h3>Apply Leave</h3>

<input
placeholder="Employee Name"
value={form.name}
onChange={e=>setForm({...form,name:e.target.value})}
/>

<select
value={form.type}
onChange={e=>setForm({...form,type:e.target.value})}
>

<option>Sick</option>
<option>Casual</option>
<option>Emergency</option>
<option>Vacation</option>
<option>Half-Day</option>

</select>

<input
type="date"
value={form.start}
onChange={e=>setForm({...form,start:e.target.value})}
/>

<input
type="date"
value={form.end}
onChange={e=>setForm({...form,end:e.target.value})}
/>

<textarea
placeholder="Reason"
value={form.reason}
onChange={e=>setForm({...form,reason:e.target.value})}
/>

<button className="submit">Submit Leave</button>

</form>

)

}