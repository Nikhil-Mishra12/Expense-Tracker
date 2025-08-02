import { useState } from "react"
import './App.css'
import ExpenseForm from "./components/ExpenseForm"
import ExpenseTable from "./components/ExpenseTable"
import expensedata from "./expensedata"
import { uselocalstorage } from "./components/hooks/Uselocalstorage"

function App() {
  const [expenses, setexpenses] = uselocalstorage('expenses',expensedata)
  //console.log(expenses);
   const[expense,setexpense]=uselocalstorage('expense',{
    title:"",
    category:"",
    amount:"",
  }) 

  const[editingRowid,setEditingRowid]=uselocalstorage('editingrowid','')

  // const[data,updatelocalstorage]=uselocalstorage('mynum',[1,2,3]) understanding
  //console.log(data)

  return (
    <>
    <main>
      <h1  
      // onClick={()=>{
      //   updatelocalstorage((prevstate) =>[...prevstate,4,5,6])
      // }} understanding purpose
      
      >
        Track Your Expense
        </h1>
        {/* only forunderstanding purpose <h2>{data.join(',')}</h2>  */}
      <div className="expense-tracker">
        <ExpenseForm setexpenses={setexpenses} 
        expense={expense} 
        setexpense={setexpense}
        editingRowid={editingRowid}
        setEditingRowid={setEditingRowid}/>

        <ExpenseTable expenses={expenses}
         setexpenses={setexpenses} 
         setexpense={setexpense}
         setEditingRowid={setEditingRowid}/>
        
      </div>
    </main>
    </>
  )
}

export default App
