import{ useState,useRef }from "react";
import{ToastContainer,toast }from "react-toastify";
import axios from "axios";

function Doubt()
{
	const rName=useRef();
	const rPhone=useRef();
	const rDoubt=useRef();

	const[name,setName]=useState("");
	const[phone,setPhone]=useState("");
	const[doubt,setDoubt]=useState("");
	const[msg,setMsg]=useState("");
	const[submit,setSubmit]=useState(false);
	const[btnText,setBtnText]=useState("Submit");

	const hName=(event)=>{ setName(event.target.value); }
	const hPhone=(event)=>{ setPhone(event.target.value); }
	const hDoubt=(event)=>{ setDoubt(event.target.value); }

	const sendmail=(event)=>{
		event.preventDefault();
		
		if(name==="")
		{
			toast.error("Name is empty");
			setMsg("");
			rName.current.focus();
			return;
		}
		if(phone==="")
		{
			toast.error("Phone no. is empty");
			setMsg("");
			rPhone.current.focus();
			return;
		}
		if(Doubt==="")
		{
			toast.error("Doubt is empty");
			setMsg("");
			rDoubt.current.focus();
			return;
		}

		setSubmit(true);
		setBtnText("emailing your doubt");
		let url="https://doubt-app-be-22dec26-jjlf.onrender.com/sendmail";
		let data={name,phone,doubt };
		axios.post(url,data)
		.then(res=>{
			setMsg(res.data);
			setName("");
			setPhone("");
			setDoubt("");
			rName.current.focus();
			setSubmit(false);
			setBtnText("Submit");
		})
		.catch(err=>{
			setMsg("issue"+err);
			setSubmit(false);
			setBtnText("Submit");
		});
	}
	
	return(
	<>
		<h1>Doubt Form</h1>
		<ToastContainer/>
		<div className="fc">
			<form onSubmit={ sendmail }>
				<input type="text"
					placeholder="Enter Your Name"
					ref={ rName }
					onChange={ hName }
					value={ name }
				/>
				<br/><br/>
				<input type="text"
					placeholder="Enter Your Phone Number"
					ref={ rPhone }
					onChange={ hPhone }
					value={ phone }
				/>
				<br/><br/>
				<textarea
					placeholder="Enter Doubt"
					row={3}
					cols={30}
					ref={ rDoubt }
					onChange={ hDoubt }
					value={ doubt }
				></textarea>
				<br/><br/>
				<input type="submit"
					value={ btnText }
					disabled={ submit }
					/>
			</form>
		</div>
			<h2>{ msg }</h2>
	</>
	);
}
export default Doubt;
			
	