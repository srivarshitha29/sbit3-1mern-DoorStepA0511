import React from 'react'


const Product = () => {
    const product = [
      {id:101,
        name:"laptops",
        category:"electronics",
        price:"starts from 50000",
        availability:"in stock",
      },
      {id:102,
        name:"smartphones",
        category:"electronics",
        price:"starts from 30000",
        availability:"in stock",
      },
      {id:103,
        name:"tablets",
        category:"electronics",
        price:"starts from 20000",
        availability:"in stock",
      },
      {id:104,
        name:"smartwatches",
        category:"electronics",
        price:"starts from 15000",
        availability:"in stock",
      },
      {id:105,
        name:"wireless earbuds",
        category:"electronics",
        price:"starts from 5000",
        availability:"in stock",
      },
    ];
  return (
    <div>
      <h2>Product</h2>
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {product.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              width: "250px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              backgroundColor: "#fff",
            }}
          >
            <h3>Product Name: {product.name}</h3>
            <p>Category: {product.category}</p>
            <p>
              <strong>Price: </strong>
              {product.price}
            </p>
            <p>Availability: {product.availability}</p>
          </div>
        ))}
      </div>
    
    </div>

  )
}

export default Product
