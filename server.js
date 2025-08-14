const express_ = require('express');
const app = express_();
const port = 3000;

app.use(express_.json());

const db = require('./db');

let products = [
    { id: 1, name: 'Product 1', price: 100 },
    { id: 2, name: 'Product 2', price: 200 },
    { id: 3, name: 'Product 3', price: 300 }
];

app.get('/home' , (request, response) => {
    response.send('Welcome to the Home Page!');
});

app.get('/jean' , (request, response) => {
    response.send('Welcome to the Server Jean!');
});

app.get('/products', (request, response) => {
    response.json(products);
})

app.get('/products/:id' , (request, response) => {
    const product = products.find(p => p.id == parseInt(request.params.id) );
    if(product)
    {
        response.json(product);
    }
    else
    {
        response.status(404).send('Product not found');
    }
})

app.get('/getStudents' , async (request, response) => {
    try{
        const [rows] = await db.query('SELECT * FROM students');
        response.json(rows);
    }
    catch (error) {
        console.error('Error fetching students:', error);
        response.status(500).send('Error fetching students');
    }
})


app.use((err, req, res, next) => {
  console.error(err.stack); // Log the error stack for debugging
  res.status(500).send('Something broke!');
});

(async () => {
    
    try{
         const connection = await db.getConnection();
         console.log('Connected to the database');
         connection.release();
    }
    catch (error) {
        console.error('Database connection failed:', error);
    }
   
})();

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});


