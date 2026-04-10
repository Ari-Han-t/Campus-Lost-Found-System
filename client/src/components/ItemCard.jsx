function ItemCard({ item, onEdit, onDelete }) {
  const formattedDate = new Date(item.date).toLocaleDateString();
  const createdAt = new Date(item.createdAt).toLocaleString();

  return (
    <article className="item-card">
      <div className="item-card-top">
        <div>
          <span className={`status-badge ${item.status.toLowerCase()}`}>{item.status}</span>
          <h3>{item.title}</h3>
        </div>
        <span className="category-badge">{item.category}</span>
      </div>

      <p className="description">{item.description}</p>

      <div className="detail-list">
        <p>
          <strong>Location:</strong> {item.location}
        </p>
        <p>
          <strong>Date:</strong> {formattedDate}
        </p>
        <p>
          <strong>Created:</strong> {createdAt}
        </p>
      </div>

      <div className="card-actions">
        <button className="primary-button" type="button" onClick={() => onEdit(item)}>
          Edit
        </button>
        <button className="danger-button" type="button" onClick={() => onDelete(item._id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default ItemCard;
