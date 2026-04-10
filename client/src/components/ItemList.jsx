import ItemCard from './ItemCard';

const categoryFilters = ['All', 'Electronics', 'ID Card', 'Books', 'Accessories', 'Others'];
const statusFilters = ['All', 'Lost', 'Found'];

function ItemList({
  items,
  filters,
  onFilterChange,
  onSearchChange,
  onEdit,
  onDelete,
  loading
}) {
  return (
    <section className="panel">
      <div className="section-header list-header">
        <div>
          <p className="eyebrow">Reported items</p>
          <h2>Browse lost and found posts</h2>
        </div>
        <span className="item-count">{items.length} item(s)</span>
      </div>

      <div className="toolbar">
        <input
          className="search-input"
          type="text"
          value={filters.search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by title, location, or description"
        />

        <select value={filters.category} onChange={(event) => onFilterChange('category', event.target.value)}>
          {categoryFilters.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select value={filters.status} onChange={(event) => onFilterChange('status', event.target.value)}>
          {statusFilters.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="empty-state">Loading items...</div>
      ) : items.length === 0 ? (
        <div className="empty-state">No items found for the selected filters.</div>
      ) : (
        <div className="item-grid">
          {items.map((item) => (
            <ItemCard key={item._id} item={item} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ItemList;
