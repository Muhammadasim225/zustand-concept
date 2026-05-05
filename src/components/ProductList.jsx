import useProductStore from "../store/productStore"

function ProductList(){
    const productList=useProductStore((state)=>state.products)
    const fetchProducts=useProductStore((state)=>state.fetchProducts)
    const deleteProduct=useProductStore((state)=>state.deleteProduct)
    return(
        <>
        <h1>Product List</h1>
        <button onClick={fetchProducts}>Fetch Products</button>
        <ul>
            {productList.map((product)=>(
                <li key={product.id}>
                    {product.title}
                    <button onClick={()=>deleteProduct(product.id)}>Delete</button>
                </li>
            ))}
        </ul>

        </>
    )
}
export default ProductList