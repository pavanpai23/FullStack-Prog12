
import React, { useState, useEffect } from 'react';

function App() {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState({ name: '', price: '', category: '' });
    const [editId, setEditId] = useState(null);

    // GET
    const fetchProducts = async () => {
        const res = await fetch('http://localhost:5000/products');
        setProducts(await res.json());
    };

    // POST / PUT
    const addProduct = async (e) => {
        e.preventDefault();

        const res = await fetch(
            `http://localhost:5000/products${editId ? '/' + editId : ''}`,
            {
                method: editId ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, price: Number(form.price) })
            }
        );

        if (res.ok) {
            setForm({ name: '', price: '', category: '' });
            setEditId(null);
            fetchProducts();
        }
    };

    // UPDATE
    const updateProduct = (p) => {
        setForm({ name: p.name, price: p.price, category: p.category || '' });
        setEditId(p._id);
    };

    // DELETE
    const deleteProduct = async (id) => {
        await fetch(`http://localhost:5000/products/${id}`, {
            method: 'DELETE'
        });
        fetchProducts();
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div style={{ maxWidth: '600px', margin: 'auto', padding: '1rem' }}>
            <h2>Product List</h2>

            <form onSubmit={addProduct}>
                <input placeholder="Name" value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})} required />

                <input type="number" placeholder="Price" value={form.price}
                    onChange={e => setForm({...form, price: e.target.value})} required />

                <input placeholder="Category" value={form.category}
                    onChange={e => setForm({...form, category: e.target.value})} />

                <button type="submit">
                    {editId ? 'Update Product' : 'Add Product'}
                </button>
            </form>

            <ul>
                {products.map(p => (
                    <li key={p._id}>
                        {p.name} - ₹{p.price} ({p.category})
                        <button onClick={() => updateProduct(p)}>Update</button>
                        <button onClick={() => deleteProduct(p._id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
