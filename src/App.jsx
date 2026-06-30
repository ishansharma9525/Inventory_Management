import React, { useState } from 'react';
import './App.css';

function App() {
  const [items, setItems] = useState([
    { id: 1, name: 'Pencils', category: 'Stationery', quantity: 15 },
    { id: 2, name: 'Notebooks', category: 'Stationery', quantity: 8 },
    { id: 3, name: 'Staplers', category: 'Office Supplies', quantity: 4 },
  ]);
  const [newItem, setNewItem] = useState({ name: '', category: '', quantity: '' });
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('asc');
  const [editingId, setEditingId] = useState(null);

  // Add new item
  const addItem = (e) => {
    e.preventDefault();
    setItems([...items, { ...newItem, id: Date.now(), quantity: Number(newItem.quantity) }]);
    setNewItem({ name: '', category: '', quantity: '' });
  };

  // Delete item
  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // Toggle sort order
  const toggleSort = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  // Filter and sort items
  const filteredItems = items
    .filter(item => filterCategory === 'All' || item.category === filterCategory)
    .sort((a, b) => sortOrder === 'asc' ? a.quantity - b.quantity : b.quantity - a.quantity);

  // Categories for filtering
  const categories = ['All', ...new Set(items.map(item => item.category))];

  return (
    <div className="App">
      <h1>Inventory Management</h1>
      
      {/* Add Item Form */}
      <form onSubmit={addItem}>
        <input
          type="text"
          placeholder="Item Name"
          value={newItem.name}
          onChange={e => setNewItem({ ...newItem, name: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Category"
          value={newItem.category}
          onChange={e => setNewItem({ ...newItem, category: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Quantity"
          value={newItem.quantity}
          onChange={e => setNewItem({ ...newItem, quantity: e.target.value })}
          min="0"
          required
        />
        <button type="submit">Add Item</button>
      </form>

      {/* Filters and Sorting */}
      <div className="controls">
        <select onChange={e => setFilterCategory(e.target.value)}>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button onClick={toggleSort}>
          Sort by Quantity ({sortOrder.toUpperCase()})
        </button>
      </div>

      {/* Inventory Table */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredItems.map(item => (
            <tr key={item.id} className={item.quantity < 10 ? 'low-stock' : ''}>
              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>{item.quantity}</td>
              <td>
                <button onClick={() => deleteItem(item.id)}>Delete</button>
                <button onClick={() => setEditingId(item.id)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Edit Modal */}
      {editingId && (
        <EditModal
          item={items.find(item => item.id === editingId)}
          onClose={() => setEditingId(null)}
          onSave={(updatedItem) => {
            setItems(items.map(item => item.id === editingId ? updatedItem : item));
            setEditingId(null);
          }}
        />
      )}
    </div>
  );
}

// Edit Modal Component
function EditModal({ item, onClose, onSave }) {
  const [editedItem, setEditedItem] = useState({ ...item });

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Edit Item</h2>
        <input
          type="text"
          value={editedItem.name}
          onChange={e => setEditedItem({ ...editedItem, name: e.target.value })}
        />
        <input
          type="text"
          value={editedItem.category}
          onChange={e => setEditedItem({ ...editedItem, category: e.target.value })}
        />
        <input
          type="number"
          value={editedItem.quantity}
          onChange={e => setEditedItem({ ...editedItem, quantity: e.target.value })}
        />
        <button onClick={() => onSave(editedItem)}>Save</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

export default App;