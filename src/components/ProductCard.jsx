import {formatPrice} from "../utils/format";

const ProductCard = ({ product }) => {
  const { title, price, thumbnail, category } = product;
  return (
    <div className="card">
      <img className="card-img-top" src={thumbnail} alt={title} />
      <div className="card-body">
        <span className="badge bg-secondary">{category}</span>
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{formatPrice(price)}</p>
        <button type="button" className="btn btn-primary">
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
