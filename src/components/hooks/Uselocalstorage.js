import { useEffect, useState } from "react";

export function uselocalstorage(key,initialdata){

const[data,setdata]=useState(initialdata)

const existingdata=JSON.parse(localStorage.getItem(key))

useEffect(()=>{
if(existingdata){
    setdata(existingdata)
}
else{
localStorage.setItem(key,JSON.stringify(initialdata))
}
},[])





const updatelocalstorage=(newdata)=>{
    if(typeof newdata==='function'){
    localStorage.setItem(key,JSON.stringify(newdata(data)))
    }
    else{
    localStorage.setItem(key,JSON.stringify(newdata))
    }
    
    setdata(newdata)
}

return[data,updatelocalstorage]
}