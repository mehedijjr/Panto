
import bannerImg from '../../assets/Hero_Img.png';
import { Products } from './Products';
export const Shop = () => {
  return (
    <section className="h-screen">
      {/* banner */}
      <div className='w-full h-100 bg-cover bg-center flex items-center justify-center text-white' style={{ backgroundImage: `url(${bannerImg})`}}>
        <h1 className='text-4xl font-bold'>Shop Our Products</h1>
      </div>
      <Products headline="What's Your Choice" />
    </section>
  );
};
