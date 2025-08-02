import  { useState } from 'react'
import Input from './Input'
import Select from './Select'
export default function ExpenseForm({setexpenses,
  expense,
  setexpense,
  editingRowid,
 setEditingRowid}) {
 
 

  const[errors,setErrors]=useState({})
  const validationConfig={
    title:[{required:true,message:'please Enter title'},
    {minlength:4,message:'title shouldbe at least four character long'}],

    category:[{required:true,message:'please Enter Category'}],

    amount:[{required:true,message:'please Enter Amount'},
    {pattern:/^\d+(\.\d{1,2})?$/,message:'please Enter valid amount'}],
  }

  const validate = (formdata) =>{
  const errosdata={}

  Object.entries(formdata).forEach(([key,value]) =>{
    validationConfig[key].some((rule)=>{
      //console.log(rule)
      if(rule.required && !value){
        errosdata[key]=rule.message
        return true
      }
      if(rule.minlength && value.length<4){
        errosdata[key]=rule.message
        return true
      } 
      if(rule.pattern && !rule.pattern.test(value)){
        errosdata[key]=rule.message
        return true
      } 
    })
  })
  setErrors(errosdata)
  return errosdata;
  }
  
  const handleSubmit=(e)=>{
    e.preventDefault()
    const validateresult=validate(expense)
    if(Object.keys(validateresult).length) return
   
    if(editingRowid){
      setexpenses((prevstate) =>
        prevstate.map((prevExpense)=>{
       // console.log(prevExpense)
        if(prevExpense.id===editingRowid){
          console.log(expense)
          return {...expense,id:editingRowid}
         }
        return prevExpense
      }))
      setexpense({
     title:"",
     category:"",
     amount:"",
   })
     setEditingRowid('')
     return
    }

    setexpenses((prevstate)=>[...prevstate,{...expense,id:crypto.randomUUID()}])
     setexpense({
     title:"",
     category:"",
     amount:"",
   })
   }

   const handlechange=(e)=>{
   // console.log(e.target)
    const {name,value}=e.target
    setexpense((prev) =>({
      ...prev,
      [name]:e.target.value,
    }))
    setErrors({})
  }

  return (
      <form className="expense-form" onSubmit={handleSubmit}>
           <Input 
           label='Title'
           id='title'
           name='title'
           value={expense.title}
           onChange={handlechange}
           error={errors.title}
           />

          <Select 
          label='Category'
           id='category'
           name='category'
           value={expense.category}
           onChange={handlechange}
           error={errors.category}
           options={['Grocery','Clothes','Bills','Education','Medicine']}
           defaultoption='Select Category'/>


          <Input 
           label='Amount'
           id='amount'
           name='amount'
           value={expense.amount}
           onChange={handlechange}
           error={errors.amount}
           />

          <button className="add-btn">{editingRowid?'Save':'Add'}</button>
        </form>
        
  )
}
