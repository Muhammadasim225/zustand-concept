import useCounterStore from "../store/counterStore";
function Counter(){
    const count=useCounterStore((state)=>state.count)
    const increment=useCounterStore((state)=>state.increment)
    const decrement=useCounterStore((state)=>state.decrement)
    const reset=useCounterStore((state)=>state.reset)


    return (
        <>
        <h1>Counter Project</h1>
        <p>Count:{count}</p>
        
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
        </>

    )

}
export default Counter;