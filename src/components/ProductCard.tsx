import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { dispatch } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch({ type: 'ADD_TO_CART', payload: product });
  };

  return (
    <div className="group bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative overflow-hidden">
        <Link to={`/product/${product._id || product.id}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-2">
          {product.isBestSeller && (
            <span className="bg-[#8d4745] text-white px-2 py-1 text-xs rounded-full">
              Bestseller
            </span>
          )}
          {product.isNew && (
            <span className="bg-green-600 text-white px-2 py-1 text-xs rounded-full">
              New
            </span>
          )}
          {product.originalPrice && (
            <span className="bg-red-500 text-white px-2 py-1 text-xs rounded-full">
              Sale
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gray-100">
          <Heart className="h-4 w-4 text-gray-600" />
        </button>

        {/* Quick add to cart */}
        <button
          onClick={handleAddToCart}
          disabled={product.stockQuantity === 0}
          className={`absolute bottom-3 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full flex items-center space-x-2 transition-all duration-300 ${product.stockQuantity === 0
              ? 'bg-gray-400 text-white cursor-not-allowed opacity-100'
              : 'bg-[#8d4745] text-white opacity-0 group-hover:opacity-100 hover:bg-[#7a3f3d]'
            }`}
        >
          <ShoppingCart className="h-4 w-4" />
          <span className="text-sm font-medium">
            {product.stockQuantity === 0 ? 'Out of Stock' : 'Add to Cart'}
          </span>
        </button>
      </div>

      <div className="p-4">
        <Link to={`/product/${product._id || product.id}`}>
          <h3 className="text-lg font-semibold text-gray-900 hover:text-[#8d4745] transition-colors duration-200 line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center mt-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${i < Math.floor(product.rating)
                  ? 'text-yellow-400 fill-current'
                  : 'text-gray-300'
                  }`}
              />
            ))}
          </div>
          <span className="ml-2 text-sm text-gray-600">
            ({product.reviews})
          </span>
        </div>

        {/* Price and Stock */}
        <div className="flex flex-col mt-3">
          <div className="flex items-center">
            <span className="text-lg font-bold text-[#8d4745]">
              ₹{product.price}
            </span>
            {product.originalPrice && (
              <span className="ml-2 text-sm text-gray-500 line-through">
                ₹{product.originalPrice}
              </span>
            )}
          </div>
          {product.stockQuantity !== undefined && product.stockQuantity <= 5 && product.stockQuantity > 0 && (
            <span className="text-xs font-semibold text-red-600 mt-1">
              Only {product.stockQuantity} left in stock!
            </span>
          )}
          {product.stockQuantity === 0 && (
            <span className="text-xs font-semibold text-gray-500 mt-1">
              Out of stock
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;