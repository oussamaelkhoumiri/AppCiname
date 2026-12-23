import { createSlice } from "@reduxjs/toolkit"

const initialState={Reservation:[],Favoris:[]}

const UserSlice=createSlice({
name:'user',
initialState,
reducers:{
    AddReseration:(state,action)=>{
    state.Reservation.push(action.payload)
},
  AnnulierReservation:(state,action)=>{
state.Reservation = state.Reservation.filter((i)=>i.id !==action.payload)
},
    AddFavoris:(state,action)=>{
   state.Favoris.push(action.payload)
},
AnnulierFavoris:(state,action)=>{
state.Favoris = state.Favoris.filter((t)=>t.id!==action.payload)
}
}})

export const {AddFavoris,AddReseration,AnnulierFavoris,AnnulierReservation}=UserSlice.actions ;
export default UserSlice.reducer;