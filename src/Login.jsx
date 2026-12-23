import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Login } from "./AuthAccunte";
import { Link, useNavigate } from "react-router-dom";
export function Logine(){
const [form,setform]=useState({email:"",password:""});
const {connexion , error} =useSelector(state=>state.AuthAcconte);
const dispatch = useDispatch();
const navigate= useNavigate();
const handleChange=(e)=>{
setform({...form,[e.target.name]:e.target.value})}
const handlsubmit=(e)=>{
e.preventDefault()
dispatch(Login(form))}
useEffect(()=>{
if(connexion) navigate("/")
},[connexion,navigate])
return(<>
<form onSubmit={handlsubmit}>
<label>E-mail</label>
<input name="email" value={form.email} onChange={handleChange}/>
<label>Mot de passe</label>
<input name="password" value={form.password} onChange={handleChange}/>
{error&&<p style={{color:"red"}}>{error}</p>}
<button type="submit">Login</button>
<p>Vous n'avez pas de compte ?<Link to="/signup">S'inscrire</Link></p>
</form>
</>)
}