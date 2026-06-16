import { Products } from "../shop/Products";
import { Expense } from "./Expense";
import { Hero } from "./Hero"
import { Materials } from "./Materials";
import { Testimonials } from "./Testimonials";
import { WhyChoose } from "./WhyChoose"



export const Home = () => {
  return (
    <>
      <Hero />
      <WhyChoose />
      <Products headline="Best Selling Product" />
      <Expense />
      <Materials />
      <Testimonials />
    </>
  );
};
