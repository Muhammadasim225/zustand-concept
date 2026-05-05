import useShopStore from "../store/shopStore"

function ShopHeader(){
    const shopName=useShopStore((state)=>state.shopName)
    const isOpenShop=useShopStore((state)=>state.isOpen)
    const toggleShop=useShopStore((state)=>state.toggleShop)
    return(
<>
<h1>{shopName}</h1>
<p>{isOpenShop}</p>
<button onClick={toggleShop}>Toggle Shop</button>
{isOpenShop && <p>Shop is Open</p>}
{!isOpenShop && <p>Shop is Closed</p>}
</>
    )
}

export default ShopHeader