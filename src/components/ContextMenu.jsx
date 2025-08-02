import React from 'react'

export default function ContextMenu ({menupositan,
  expenses,
  setmenupositan,
  setexpenses,
  rowid,
 setexpense,
setEditingRowid}) {
  if(!menupositan.left) return
  return ( 
    <div className="context-menu" style={{...menupositan}}>
            <div onClick={()=>{
              //console.log(rowid)
             const {title,category,amount,id}= expenses.find((expense) =>expense.id===rowid)
             //console.log(foundexpense)
             setEditingRowid(rowid)
              setexpense({title,category,amount})
              setmenupositan({})
              }}>
                Edit
                </div>


            <div onClick={()=>{
             setexpenses((prevstate)=>prevstate.filter(expense =>expense.id!==rowid))
            setmenupositan({})
          }}
              >Delete</div>
        </div>
  )
}
