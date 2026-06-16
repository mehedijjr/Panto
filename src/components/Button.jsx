import btnIcon from '../assets/Vector.png'

export const Button = ({text}) => {
  return (
    <button className="text-primary text-sm flex items-center gap-1">
      {text}
      <img src={btnIcon} alt="button icon" />
    </button>
  );
};
