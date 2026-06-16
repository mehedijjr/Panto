import { AiFillStar, AiOutlineStar } from "react-icons/ai";

export const Rating = ({ rating = 0 }) => {
  const totalStars = 5;
  const numRating = Number(rating);

  return (
    <div className="flex space-x-1">
      {Array.from({ length: totalStars }, (_, index) => {
        const starIndex = index + 1;

        return starIndex <= numRating ? (
          <AiFillStar key={index} className="text-yellow-500" />
        ) : (
          <AiOutlineStar key={index} className="text-gray-400" />
        );
      })}
    </div>
  );
};