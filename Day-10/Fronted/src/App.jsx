import React, { useEffect, useState } from 'react'
import axios from 'axios'
//axios-- easy and reable hota hai
const App = () => {

  const [notes, setnotes] = useState([]);
     console.log("heoolo");
   function fetchnotes(){
        axios.get('https://backend2-0-1-p6ww.onrender.com/api/notes')
        .then((res)=>{
          setnotes(res.data.notes)
  
      })
  }
  function submitHandeler(e){
    e.preventDefault();

    const {title,description} = e.target.elements;
    console.log(title.value,description.value);


    axios.post('https://backend2-0-1-p6ww.onrender.com/api/notes' ,{
      title:title.value,
      description:description.value
    })
      .then(res =>{
        console.log(res.data);
        fetchnotes()
        
      })

    
  }

  function deleteHandeler(noteId){
    
     axios.delete('https://backend2-0-1-p6ww.onrender.com/api/notes/'+noteId)
        .then(res=>{
          
          console.log(res.data);
          fetchnotes()
  
      })
    
  }

  useEffect(()=>{
    fetchnotes()
  },[])

  return (
    <>
    <form className='note-create-form' onSubmit={(e)=>{
      submitHandeler(e)
    }}>
      <input name = "title" type="text" placeholder='Enter title' />
      <input name = "description" type="text" placeholder='Enter Description' />
      <button>create notes</button>
    </form>
    <div className="notes">
      {
        notes?.map((note)=>{
          return <div className="note">
            <h1>{note.title}</h1>
            <p>{note.description}</p>
            <button onClick={()=>{
              deleteHandeler(note._id)
            }}> Delete</button>
          </div>
        })
      }
      
    </div>
    </>
  )
}

export default App