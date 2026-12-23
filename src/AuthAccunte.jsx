import { createSlice, nanoid } from "@reduxjs/toolkit"
const initialState = {
  users: [{ id: "1", name: "Admin", email: "admin@mail.com", password: "admin123", role: "admin" }],
  connexion: null,
  error: "",
}
const AccunteSlice = createSlice({
  name: "AuthAcconte",
  initialState,
  reducers: {
    signeUp: (state, action) => {
      const { name, email, password } = action.payload
      const exist = state.users.find((user) => user.email === email)
      if (exist) {
        state.error = "cet email deja utiliser !"
        return;}
      const user = { id: nanoid(), name, email, password ,role:'user'}
      state.users.push(user)
      state.connexion = user
      state.error = ""},
    Login: (state, action) => {
     const {email,password}=action.payload
     const user=state.users.find(u=>u.email===email&&u.password===password)
    if(!user){state.error="E-mail or password incorrect !"}
    else{
    state.error=""
    state.connexion=user}
    },
    Logout:(state)=>{
        state.connexion=null
}},})
export const { signeUp, Login ,Logout} = AccunteSlice.actions
export default AccunteSlice.reducer