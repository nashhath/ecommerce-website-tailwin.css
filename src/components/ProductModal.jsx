
export default function ProductModal({ product, close, addToCart }) {
  const handleAddToCart = () => {
    addToCart(product)
    close()
  }

  return (
    <div className="modal" onClick={close}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <button className="close" onClick={close}>✕</button>
        <img src={product.image} alt={product.name} />
        <h2>{product.name}</h2>
        <div className="product-info">
          <p className="brand">{product.brand}</p>
          <p className="category">{product.category.toUpperCase()}</p>
          <div className="rating">{'★'.repeat(Math.floor(product.rating))} {product.rating}/5</div>
        </div>
        <p className="price">₹{product.price}</p>
        <p className="desc">{product.description}</p>
        
        <div className="features">
          <h4>Key Features:</h4>
          <ul>
            {product.features.map((feature, i) => <li key={i}>{feature}</li>)}
          </ul>
        </div>
        
        <div className="specs">
          <h4>Specifications:</h4>
          {Object.entries(product.specifications).map(([key, value]) => (
            <div key={key} className="spec-row">
              <span className="spec-key">{key}:</span>
              <span className="spec-value">{value}</span>
            </div>
          ))}
        </div>
        
        {product.reviews && (
          <div className="reviews">
            <h4>Customer Reviews:</h4>
            {product.reviews.map((review, i) => (
              <div key={i} className="review-item">
                <div className="review-header">
                  <span className="reviewer-name">{review.name}</span>
                  <span className="review-rating">{'⭐'.repeat(review.rating)}</span>
                </div>
                <p className="review-comment">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
        
        <button className="btn-primary" onClick={handleAddToCart}>Add to Cart</button>
      </div>
    </div>
  )
}
