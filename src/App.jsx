import { useState } from "react"
import AccordRender from "./accord-render";
const accords=[
    {
        title:"What is React?",
        content:"React is a JavaScript library for building user interfaces."
    },
     {
      title: "Why use React?",
      content: "React is flexible, efficient, and component-based."
    },
    {
      title: "How does React work?",
      content: "React creates a virtual DOM and updates it efficiently."
    },
    {
  title: "What is JSX?",
  content: "JSX is a syntax extension that allows writing HTML-like code inside JavaScript."
},
{
  title: "What are React components?",
  content: "React components are reusable building blocks that define how parts of the UI should appear."
}
]


function App(){
    const[accord,setAccord]=useState(0);
    function handleClick(index){
        setAccord(accord===index ? null:index)
    }
    return(
        <>
        <div className="accordion">
            {accords.map((acc,index)=>(
               <AccordRender key={index} acc={acc} index={index} accord={accord} onClick={()=>handleClick(index)}/>
            )
        )
        }
       </div>
        </>
    )
}
export default App;
