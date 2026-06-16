import { useState } from "react";
import { products } from "../../utils/products";
import { ProductCard } from "./ProductCard";
import btnIcon from "../../assets/button-icon.png";

export const Products = ({ headline }) => {
  const categories = ["Chair", "Beds", "Sofa", "Lamp"];

  const [selectedCategory, setSelectedCategory] = useState("Chair");
  const [visibleProducts, setVisibleProducts] = useState(4);

  const filteredProducts = products.filter(
    (product) => product.category === selectedCategory,
  );

  const loadMoreProducts = () => {
    setVisibleProducts((prevVisible) => prevVisible + 4);
  };
  return (
    <div>
      <div className="section-container">
        <h2 className="text-4xl font-bold text-center my-8">{headline}</h2>

        {/* categories tabs */}
        <div className="bg-[#EEEEEE] max-w-md mx-auto sm:rounded-full md:py-2.5 px-5 mb-16">
          <div className="flex flex-col sm:flex-row items-center md:justify-between justify-center gap-4">
            {categories.map((category, index) => (
              <button
                onClick={() => {
                  setSelectedCategory(category);
                  setVisibleProducts(4);
                }}
                key={index}
                className={`sm:px-5 px-8 py-1 rounded-full hover:bg-primary hover:text-white transition-colors ${selectedCategory === category ? "bg-white text-primary" : ""}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.slice(0, visibleProducts).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* load more button */}
        {visibleProducts < filteredProducts.length && (
          <div className="flex justify-center items-center mt-8">
            <button onClick={loadMoreProducts} className="text-primary text-base font-semibold flex items-center gap-1">
              View All
              <img src={btnIcon} alt="button icon" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
