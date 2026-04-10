import { useEffect, useState } from 'react';
import ItemForm from './components/ItemForm';
import ItemList from './components/ItemList';
import api from './services/api';

const initialFilters = {
  category: 'All',
  status: 'All',
  search: ''
};

function App() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // This function keeps the item list synced with the backend and current filters.
  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await api.get('/items', {
        params: {
          category: filters.category,
          status: filters.status,
          search: filters.search
        }
      });
      setItems(response.data);
      setError('');
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Could not load items');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [filters.category, filters.status, filters.search]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      setIsSubmitting(true);

      if (editingItem) {
        await api.put(`/items/${editingItem._id}`, formData);
        setMessage('Item updated successfully');
        setEditingItem(null);
      } else {
        await api.post('/items', formData);
        setMessage('Item added successfully');
      }

      setError('');
      await fetchItems();
    } catch (requestError) {
      setMessage('');
      setError(requestError.response?.data?.message || 'Could not save item');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const shouldDelete = window.confirm('Are you sure you want to delete this item?');

    if (!shouldDelete) {
      return;
    }

    try {
      await api.delete(`/items/${id}`);
      setMessage('Item deleted successfully');
      setError('');
      await fetchItems();
    } catch (requestError) {
      setMessage('');
      setError(requestError.response?.data?.message || 'Could not delete item');
    }
  };

  const handleFilterChange = (name, value) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      [name]: value
    }));
  };

  const handleSearchChange = (value) => {
    setFilters((currentFilters) => ({
      ...currentFilters,
      search: value
    }));
  };

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">Campus utility app</p>
        <h1>Campus Lost & Found System</h1>
        <p className="hero-copy">
          Report lost items, post found belongings, and help reconnect students with their things.
        </p>
      </header>

      {message && <div className="alert success-alert">{message}</div>}
      {error && <div className="alert error-alert">{error}</div>}

      <div className="layout-grid">
        <ItemForm
          onSubmit={handleCreateOrUpdate}
          editingItem={editingItem}
          onCancelEdit={() => setEditingItem(null)}
          isSubmitting={isSubmitting}
        />

        <ItemList
          items={items}
          filters={filters}
          onFilterChange={handleFilterChange}
          onSearchChange={handleSearchChange}
          onEdit={setEditingItem}
          onDelete={handleDelete}
          loading={loading}
        />
      </div>
    </main>
  );
}

export default App;
