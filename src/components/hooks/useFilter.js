import { useState } from "react"
import { uselocalstorage } from "./Uselocalstorage"


export  function useFilter(datalist,callback) {
    const [query,setquery]=uselocalstorage('query','')
   // console.log(callback)
 const filtereddata= datalist.filter((el)=>{
return callback(el).toLowerCase().includes(query)
  })
 return [filtereddata,setquery]
}
