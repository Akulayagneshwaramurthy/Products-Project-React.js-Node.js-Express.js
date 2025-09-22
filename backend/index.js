const express = require('express');
const cors = require('cors');
const app =express();
const PORT = 5500;

app.use(cors());
app.use(express.json());

const products = [
    {id:1, name:"Product 1", price:100, qty:1},
    {id:2, name:"Product 2", price:200, qty:1},
    {id:3, name:"Product 3", price:300, qty:1},
    {id:4, name:"Product 4", price:400, qty:1},
    {id:5, name:"Product 5", price:500, qty:1}
];

app.get('/products', (req, res)=>{
    res.json(products);
});

app.post('/products', (req, res)=>{
    const newProduct = req.body;
    products.push(newProduct);
    res.json(newProduct);
});

app.put('/products/:id', (req, res)=>{
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);
    products[index] = { ...products[index], ...req.body };
    res.json(products[index]);
});

app.delete('/products/:id', (req, res)=>{
    const id = parseInt(req.params.id);
    const index = products.findIndex(p => p.id === id);
    products.splice(index, 1);
    res.json(products);
});

app.listen(PORT, ()=>{
    console.log(`Server is running on port http:localhost:${PORT}`);
});