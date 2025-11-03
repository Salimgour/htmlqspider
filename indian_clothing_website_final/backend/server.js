const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/products', (req, res) => {
  res.json([
    { 
      id: 1, 
      name: 'Blue Denim Jeans', 
      category: 'jeans', 
      price: 799,
      size: ['S', 'M', 'L', 'XL'],
      color: 'Blue',
      image: 'https://images.unsplash.com/photo-1583000951723-457dc1fca249?auto=format&fit=crop&w=500&q=80',
      whatsapp: 'https://wa.me/917983437832?text=Hi%2C%20I%27m%20interested%20in%20buying%3A%0AProduct%3A%20Blue%20Denim%20Jeans%0ACategory%3A%20Jeans%0ASize%3A%20M%0AColor%3A%20Blue%0APrice%3A%20%E2%82%B9799'
    },
    { 
      id: 2, 
      name: 'White Cotton T-Shirt', 
      category: 'tshirt', 
      price: 499,
      size: ['M', 'L'],
      color: 'White',
      image: 'https://images.unsplash.com/photo-1586864381393-bd194e4f8b51?auto=format&fit=crop&w=500&q=80',
      whatsapp: 'https://wa.me/917983437832?text=Hi%2C%20I%27m%20interested%20in%20buying%3A%0AProduct%3A%20White%20Cotton%20T-Shirt%0ACategory%3A%20T-Shirts%0ASize%3A%20M%0AColor%3A%20White%0APrice%3A%20%E2%82%B9499'
    },
    { 
      id: 3, 
      name: 'Formal Striped Shirt', 
      category: 'shirt', 
      price: 899,
      size: ['L', 'XL'],
      color: 'Gray',
      image: 'https://images.unsplash.com/photo-1618354691249-7dd17e9b7353?auto=format&fit=crop&w=500&q=80',
      whatsapp: 'https://wa.me/917983437832?text=Hi%2C%20I%27m%20interested%20in%20buying%3A%0AProduct%3A%20Formal%20Striped%20Shirt%0ACategory%3A%20Shirts%0ASize%3A%20L%0AColor%3A%20Gray%0APrice%3A%20%E2%82%B9899'
    }
  ]);
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
