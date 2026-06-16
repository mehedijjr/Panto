import materialImg1 from "../../assets/material1.png";
import materialImg2 from "../../assets/material2.png";
import materialImg3 from "../../assets/material3.png";
import { Button } from "../../components/Button";

export const Materials = () => {
  return (
    <section className="section-container my-24 flex flex-col md:flex-row items-center justify-between md:gap-20 gap-8">
      <div className="md:w-1/2 mx-auto">
        <h3 className="uppercase text-lg font-semibold text-primary mb-4">
          Materials
        </h3>
        <h2 className="capitalize text-4xl font-bold lg:w-1/2 mb-4">
          Very serious materials for making furniture
        </h2>
        <p className="text-secondary dark:text-white mb-5 lg:w-1/3">
          Because panto was very serious about designing furniture for our
          environment, using a very expensive and famous capital but at a
          relatively low price
        </p>
        <Button text="More Info" />
      </div>

      <div className="md:w-1/2 grid grid-cols-2 md:grid-cols-3 md:items-end items-center">
        <div>
            <img src={materialImg1} alt="Material 1" />
            <img src={materialImg2} alt="Material 2" />
        </div>
        <div className="col-span-1 md:col-span-2">
            <img src={materialImg3} alt="Material 3" className="w-full md:h-135.25" />
        </div>
      </div>
    </section>
  );
};
