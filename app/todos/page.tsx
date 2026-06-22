import axios from 'axios';

async function getTodos(){
    const response = await axios.get("https://jsonplaceholder.typicode.com/todos/");
    return response.data;
}

export default async function Todos(){
    const todos = await getTodos();
    return <div>
        {todos.map((todo: iTodo)=><Todo title={todo.title} completed={todo.completed}></Todo>)}
    </div>
}

interface iTodo{
    title: string;
    completed: boolean;
}

function Todo({title,completed}: iTodo){
    return <div className="flex justify-center">
        {title} {completed?"done":"not done"}
    </div>
}