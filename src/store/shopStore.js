import {create} from "zustand"

const useShopStore=create((set)=>({
    itemCount:0,
    shopName:"Abdullah ki Dukan",
    isOpen:true,

    addItem:()=>set((state)=>({itemCount:state.itemCount+1})),
    removeItem:()=>set((state)=>({itemCount:Math.max(0,state.itemCount-1)})),
    toggleShop:()=>set((state)=>({isOpen:state.isOpen === false})),
    changeShopName:()=>set((state)=>state.shopName)
}))


export default useShopStore