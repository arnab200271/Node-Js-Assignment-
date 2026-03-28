import { configureStore } from "@reduxjs/toolkit";
import empmanage  from "../slice/empmanageSlice"

const store = configureStore({
    reducer:{
      emp:empmanage
    }
})

export default store