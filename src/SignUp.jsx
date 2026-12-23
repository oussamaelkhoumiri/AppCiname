import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signeUp } from "./AuthAccunte";
import { Link, useNavigate } from "react-router-dom";
export function SigneUp(){
const [form,setform]=useState({name:"",email:"",password:""});
const {connexion , error} =useSelector(state=>state.AuthAcconte);
const dispatch = useDispatch();
const navigate= useNavigate();
const handleChange=(e)=>{
setform({...form,[e.target.name]:e.target.value})}
const handlsubmit=(e)=>{
e.preventDefault()
dispatch(signeUp(form))}
useEffect(()=>{
if(connexion) navigate("/")
},[connexion,navigate])
return(<>
<form onSubmit={handlsubmit}>
<label>Name</label>
<input name="name" value={form.name} onChange={handleChange}/>
<label>E-mail</label>
<input name="email" value={form.email} onChange={handleChange}/>
<label>Mot de passe</label>
<input name="password" value={form.password} onChange={handleChange}/>
{error&&<p style={{color:"red"}}>{error}</p>}
<button type="submit">Login</button>
<p>Vous deja de compte ?<Link to="/login">Login</Link></p>
</form>
</>)
}