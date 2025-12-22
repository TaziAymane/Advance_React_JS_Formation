import React, { useState } from 'react'

export default function Form() {
    const [name,setName] = useState('');
    const [age,setAge] = useState('');
    const [Text,setText] = useState('');

    const handelFormData = (e)=>{
        e.preventDefault()
       setText(`Name : ${name}  Age : ${age}`)
    }
  return (
    <>
    <form onSubmit={handelFormData}>
      <input type="text"   name='name' onChange={(e)=>{setName(e.target.value)}}/>
      <input type="number" name="age" onChange={(e)=>{setAge(e.target.value)}}/>
      <input type="submit" />
    </form>
    <p>{Text}</p>
    </>

  )
}
