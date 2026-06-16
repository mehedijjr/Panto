import { FiPlus } from "react-icons/fi";
import { Rating } from "../../components/Rating";
import { getImgUrl } from "../../utils/getImageUrl";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";

export const ProductCard = ({ product }) => {
  const {addToCart} = useContext(CartContext);
  return (
    <div>
      <div className="bg-[#FAFAFA]">
        <img
          src={getImgUrl(`${product.imageUrl}`)}
          alt={product.name}
        />
      </div>
      <div className="p-6 bg-white dark:bg-black shadow-sm">
        <h4 className="text-base mb-1">
          {product.category}
        </h4>
        <h3 className="font-semibold text-xl mb-2">
          {product.name}
        </h3>
        <Rating Rating={product.rating} />
        <div className="mt-5 flex justify-between items-center">
          <p className="text-secondary dark:text-white text-lg font-bold"><sup>$ <span>{product.price}</span></sup></p>
          <button onClick={() => {
            addToCart(product)
          }} className="text-white bg-secondary p-2 rounded-full hover:bg-black/75 transition-colors duration-200"><FiPlus /></button>
        </div>
      </div>
    </div>
  );
};
