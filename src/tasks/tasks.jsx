import React, { useState } from 'react'
import styled from 'styled-components'

const TodoList = () => {

    const [todo, setTodo] = useState([])
    const [text, setText] = useState("")
    const AddBtn = (event) =>{
        event.preventDefault()
        const value = text.trim()
        if(!value)return

        const newTodo = {
            id: Date.now(),
            text:value,
            done:false
        }

        setTodo(prev =>([newTodo, ...prev]))
        setText("")

    }


        const deleteBtn = (id) =>{
            setTodo((prev) => prev.filter((data)=> data.id !== id))
        }
        
        const toggleTodo = (id) =>{
            setTodo((prev) => prev.map((data) => data.id === id ? {...data, done : !data.done} : data))
        }

        const ClearAll = ()=>{
            setTodo([])
        }

  return (
    <Container>
        <TodoWrapper>
            <h1>My Weekly Planner:</h1><br /><br />

            <span>Total: {todo.length}</span><br />
            <span>Done : {todo.filter((data) => data.done).length}</span><br /><br />
            <Form onSubmit={AddBtn}>
                <Input type="text" value={text} onChange={(e)=> setText(e.target.value)} />
                <Button type="submit">Add</Button>
                <Button onClick={ClearAll}>Clear All</Button>
            </Form><br />
            
            <ul>
                {todo.map((value, index)=>{
                    return(
                        <div style={{display:"flex", justifyContent:"space-between"}} key={value.id}>
                            <li style={{listStyleType:"none"}}>
                                <input type="checkbox" onChange={()=> toggleTodo(value.id)} />
                                <span style={{textDecoration: value.done ? "line-through" : "none"}}>
                                    {index}
                                    {value.text}
                                </span>
                                
                            </li>
                            <Button onClick={()=> deleteBtn(value.id)}>Delete</Button>
                        </div>
                    )
                })}

            </ul><br /><br /><br />
            <textarea style={{padding:"10px", paddingLeft:"15px"}} 
                cols={50} rows={5} placeholder="start every morning with pleasure">  
            </textarea><br /><br />

            <button style={{display:"flex", marginLeft:"20px", padding:"5px"}} type="submit">Submit</button>
        </TodoWrapper>
        
    </Container>
  )
}

const Container = styled.div`
    margin-top: 100px;
    margin-left: 200px;
`
const TodoWrapper = styled.div`
    text-align: center;
    padding: 20px;
    border: 1px solid lightgray;
    border-radius: 8px;
`
const Form = styled.form`
    display: flex;
    justify-content: center;
`
const Button = styled.button`
    padding: 5px 14px;
    margin-left: 10px;
`
const Input = styled.input`
    width: 300px;
    padding-left: 10px;
`

export default TodoList