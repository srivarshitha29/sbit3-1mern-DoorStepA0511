import React ,{useState}from 'react'
const products=[
  {id:1,name:"laptops",price:"50k",manufacturer:"abc company", category:"electronics",mfdate:"2022-01-01"},
  {id:2,name:"tablets",price:"30k",manufacturer:"xyz company",category:"electronics",mfdate:"2022-02-01"},
  {id:3,name:"smartphones",price:"70k",manufacturer:"pqr company",category:"electronics",mfdate:"2022-03-01"},
  {id:4,name:"smartwatches",price:"70k",manufacturer:"pqr company",category:"electronics",mfdate:"2022-03-01"},
  {id:5,name:"wireless earbuds",price:"70k",manufacturer:"pqr company",category:"electronics",mfdate:"2022-03-01"}
]
const Search = () => {
  const [search, setSearch] = useState('')

  const filteredProducts = () => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  return (
    <div>
      <h2>SearchProducts</h2>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
      {filteredProducts().map((product) => (
          <li key={product.id} style={{ marginBottom: "15px" ,border:"1px solid black",padding:"10px",borderRadius:"10px",listStyleType:"none"}}>
            <h3>product Name: {product.name}</h3>
            <p>Price: {product.price}</p>
            <p>Manufacturer: {product.manufacturer}</p>
            <p>Category: {product.category}</p>
            <p>Manufacture Date: {product.mfdate}</p>
          </li>
        ))}
        </ul>
    </div>
  )
}

export default Search

