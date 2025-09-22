import { useState } from 'react'
import axios from 'axios'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [products, setProducts] = useState([])
  const [search,setSearch] = useState('')
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')

  useEffect(() => {
    axios.get('http://localhost:5500/products')
      .then(response => {setProducts(response.data)})
      .catch(error => console.error('Error fetching products:', error));
},[]);

const handleSubmit = (e) => {
  e.preventDefault();
  const newProduct = {
    id: products.length + 1,
    name,
    price: parseFloat(price),
    qty: 1
  };
  if(!name || !price){
    alert("Please fill all the fields");
    return;
  } 
  axios.post('http://localhost:5500/products', newProduct)
    .then(response => {
      setProducts([...products, response.data]);
      setName('');
      setPrice('');
    })
    .catch(error => console.error('Error adding product:', error));
};

const handledecr = (id) => {
  const product = products.find(p => p.id === id);
  if(product.qty > 1){
  const updateproduct = {...product, qty:product.qty-1}
  axios.put(`http://localhost:5500/products/${id}`, updateproduct)
  .then(response => {
    setProducts(products.map(p => p.id === id ? response.data : p));
  })
  }
}

const handleincr = (id) => {
  const product = products.find(p => p.id === id);
  const updateproduct = {...product, qty:product.qty+1}
  axios.put(`http://localhost:5500/products/${id}`, updateproduct)
  .then(response => {
    setProducts(products.map(p => p.id === id ? response.data : p));
  })
}

const del = (id) => {
  axios.delete(`http://localhost:5500/products/${id}`)
    .then(response => {
      setProducts(response.data);
    })
    .catch(error => console.error('Error deleting product:', error));
};

const totalprice = products.reduce((sum,p) => sum+p.price*p.qty,0)

const filterproducts = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
    <div className='w-300 py-5 pl-100'>
      <input type="text" placeholder='Search..........' className='border-2 w-full font-bold border-gray-200 text-gray-600 focus:text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 py-2 px-4 rounded-lg' value={search} onChange={(e) => setSearch(e.target.value)} />
    </div>
      <div className='flex justify-between'>
        <form onSubmit={handleSubmit} className='mt-5 mx-auto shadow-lg border-2 border-gray-300 rounded-lg w-100 h-80 p-10'>
          <h2 className='text-3xl font-bold ml-17 mb-6'>Add Product</h2>
          <input className='border-2 w-full border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 py-2 px-4 rounded-lg' type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Enter product name' />
          <br/> <br/>
          <input className='border-2 w-full border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 py-2 px-4 rounded-lg' type="text" value={price} onChange={(e) => setPrice(e.target.value)} placeholder='Enter product price' />
          <br/> <br/>
          <button className='bg-blue-500 hover:bg-blue-700 cursor-pointer text-white py-2 px-6 ml-21 rounded-lg' type="submit">Add Product</button>
        </form>
        <table className='mt-5 mx-auto border-2 border-gray-300 rounded-lg w-200 h-150 p-10'>
          <thead>
            <tr>
              <th className='border-2 border-gray-300 px-4 py-2'>ID</th>
              <th className='border-2 border-gray-300 px-4 py-2'>Name</th>
              <th className='border-2 border-gray-300 px-4 py-2'>Price</th>
              <th className='border-2 border-gray-300 px-4 py-2'>Qty</th>
              <th className='border-2 border-gray-300 px-4 py-2'>Del</th>
            </tr>
          </thead>
          <tbody>
            {filterproducts.map(product => (
              <tr key={product.id} className='text-center'>
                <td className='border-2 border-gray-300 px-4 py-2'>{product.id}</td>
                <td className='border-2 border-gray-300 px-4 py-2'>{product.name}</td>
                <td className='border-2 border-gray-300 px-4 py-2'>{product.price*product.qty}</td>
                <td className="border-2 border-gray-300 px-4 py-2">
  <div className="flex items-center justify-between space-x-2 bg-gray-100 rounded-lg w-24 mx-auto">
    <button
      className="bg-gray-200 hover:bg-gray-300 cursor-pointer text-gray-700 font-bold rounded-lg px-2 py-1 transition-colors duration-200"
      onClick={() => handledecr(product.id)}
    >
      -
    </button>
    <span className="font-medium text-gray-800">{product.qty}</span>
    <button
      className="bg-blue-500 hover:bg-blue-600 cursor-pointer text-white font-bold rounded-lg px-2 py-1 transition-colors duration-200"
      onClick={() => handleincr(product.id)}
    >
      +
    </button>
  </div>
</td>

                <td className='border-2 border-gray-300 px-4 py-2'>
                  <button type='button' onClick={() => del(product.id)} className='bg-red-500 hover:bg-red-700 cursor-pointer text-white py-1 px-3 rounded-lg'>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className='font-bold'>
              <td className='border-2 border-gray-300 px-4 py-2' colSpan="5">Total Price: <span className='ml-55'>{totalprice}</span> </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </>
  )
}

export default App
