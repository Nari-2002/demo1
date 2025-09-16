import React from 'react'

function Details() {
    const [data,setData]=React.useState({
        name:"",
        email:"",
        password:""
    })
    const [submit,setSubmit]=React.useState(false)
  return (
    <div>
        <input type="text" placeholder='Enter your name' onChange={(e)=>setData({...data,name:e.target.value})}/>
        <br />
        <input type="email" placeholder='Enter your email' onChange={(e)=>setData({...data,email:e.target.value})} />
        <br />
        <input type="password" placeholder='Enter your password'  onChange={(e)=>setData({...data,password:e.target.value})}/>
        <br />
        <button type="submit" onClick={()=>setSubmit(true)}>Submit</button>
        {submit && <div>
            <h3>Your Details</h3>
            <p>Name: {data.name}</p>
            <p>Email: {data.email}</p>
        </div>}
    </div>
  )
}

export default Details