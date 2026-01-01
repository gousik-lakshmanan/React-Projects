import { useReducer } from "react";

const initialState = [
    { id: 1, name: "Reading" },
    { id: 2, name: "writing" }
];

// hardcoded items were enable warning on spelling mistake so handle like this:
const TODOS_ACTIONS = {
    ADD_TASK:"ADD_TASK",
    DELETE_TASK:"DELETE_TASK"
}

function reducer(state, action){
    switch (action.type){
        case TODOS_ACTIONS.ADD_TASK:
            return [...state,{id:state.length + 1, name: action.payload}]
        case TODOS_ACTIONS.DELETE_TASK:
            return state.filter((task) => task.id !== action.payload)
        default:
            return state;
    }
}

function init(initialState){
    // const data = [...initialState, {id:1, name:"Reading"}];
    // return data;
    return initialState;
}

export const Todos = () => {

    // const [state, dispatch] = useReducer[reducer, initialState];
    // const [count, setCount] = useState(0);

    const [todos, dispatch] = useReducer(reducer, initialState, init);

    const addTask = (e) => {
        if(e.key === "Enter"){
            dispatch({type: TODOS_ACTIONS.ADD_TASK, payload: e.target.value})
        }
    };

    // const deleteTask = (id) =>{
    //      dispatch({type:"DELETE_TASK", payload: id})
    // }
  return(
  <>
    <h3>Task List {todos.length}</h3>
    <label htmlFor="task">Enter Task:</label>
    <input type="text" id="task" onKeyDown={(e) => addTask(e)}/>

    <ul>
        {todos.map((todo) => {
            return <li key={todo.id}>
                {todo.id}. {todo.name}
                {/* <button onClick={() => deleteTask(todo.id)}>Delete</button> */}
                <button onClick={() => dispatch({type: TODOS_ACTIONS.DELETE_TASK, payload: todo.id})}>Delete</button>
                </li>
        })}
    </ul>
  </>
  );
}
