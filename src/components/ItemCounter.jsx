import useShopStore from "../store/shopStore";

function ItemCounter(){
    const itemCount=useShopStore((state)=>state.itemCount)
    const addCount=useShopStore((state)=>state.addItem)
    const removeCount=useShopStore((state)=>state.removeItem)
    return(
        <>
        <h1>Total Items:-{itemCount}</h1>
        <button onClick={addCount}>Add Item</button>
        <button onClick={removeCount}>Remove Item</button>
        </>

    )

}
export default ItemCounter;