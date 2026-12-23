import { createSlice, nanoid } from "@reduxjs/toolkit"
import { fallbackMovies } from "./movies"

const initialState={Moves:fallbackMovies, loaded:false}
const AdminSlice=createSlice({
name:'admin',
initialState,
reducers:{
SetMoves:(state,action)=>{
 state.Moves = action.payload
 state.loaded = true
},
AddMoves:(state,action)=>{
 state.Moves.push({id:nanoid(), ...action.payload})
},
DeleteMoves:(state,action)=>{
 state.Moves = state.Moves.filter((i)=>i.id!==action.payload)}
,
ModifierMoves:(state,action)=>{
const index =state.Moves.findIndex((i)=>i.id===action.payload.id);
if ( index !== -1){
state.Moves[index]={...state.Moves[index],...action.payload}}
}}})
export const {SetMoves,AddMoves,DeleteMoves,ModifierMoves}=AdminSlice.actions
export default AdminSlice.reducer