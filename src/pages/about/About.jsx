import aboutBgImg from "../../assets/about-background.jpg"
import { Expense } from "../home/Expense";

export const About = () => {
  return (
    <section>
      {/* banner */}
      <div className="w-full h-100 bg-no-repeat bg-cover flex items-center justify-center text-white" style={{backgroundImage: `url(${aboutBgImg})`}}>
        <div>
          <h1 className="text-5xl font-bold underline underline-offset-4">About Page</h1>
        </div>
      </div>
      <Expense />
    </section>
  );
};
