import { useEffect, useState } from 'react';

const categories = ['Electronics', 'ID Card', 'Books', 'Accessories', 'Others'];
const statuses = ['Lost', 'Found'];

const initialFormState = {
  title: '',
  description: '',
  category: 'Electronics',
  location: '',
  date: '',
  status: 'Lost'
};

function ItemForm({ onSubmit, editingItem, onCancelEdit, isSubmitting }) {
  const [formData, setFormData] = useState(initialFormState);

  // When a card is edited, preload its values into the form.
  useEffect(() => {
    if (editingItem) {
      setFormData({
        title: editingItem.title,
        description: editingItem.description,
        category: editingItem.category,
        location: editingItem.location,
        date: editingItem.date.slice(0, 10),
        status: editingItem.status
      });
      return;
    }

    setFormData(initialFormState);
  }, [editingItem]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(formData);

    if (!editingItem) {
      setFormData(initialFormState);
    }
  };

  return (
    <section className="panel">
      <div className="section-header">
        <div>
          <p className="eyebrow">{editingItem ? 'Update item' : 'New report'}</p>
          <h2>{editingItem ? 'Edit lost or found item' : 'Create a lost or found item'}</h2>
        </div>
      </div>

      <form className="item-form" onSubmit={handleSubmit}>
        <label>
          Title
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter item title"
            required
          />
        </label>

        <label>
          Description
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the item"
            rows="4"
            required
          />
        </label>

        <div className="form-grid">
          <label>
            Category
            <select name="category" value={formData.category} onChange={handleChange}>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label>
            Status
            <select name="status" value={formData.status} onChange={handleChange}>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="form-grid">
          <label>
            Location
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Where was it lost/found?"
              required
            />
          </label>

          <label>
            Date
            <input name="date" type="date" value={formData.date} onChange={handleChange} required />
          </label>
        </div>

        <div className="form-actions">
          <button className="primary-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving...' : editingItem ? 'Update Item' : 'Add Item'}
          </button>

          {editingItem && (
            <button className="secondary-button" type="button" onClick={onCancelEdit}>
              Cancel Edit
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ItemForm;
