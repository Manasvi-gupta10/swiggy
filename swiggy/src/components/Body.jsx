import React, { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import Apicalling from "./Apicalling";
import Search from "./Search";

const Body = () => {
  const allrestaurant = Apicalling();
  const [resdata, setresdata] = useState(allrestaurant);

  //click1 and click2 is only for styling ki wo particular button active toh kya styling yani UI dikhega
  const [click1, setclick1] = useState(false);
  const [click2, setclick2] = useState(false);

  useEffect(() => {
    if (allrestaurant && allrestaurant.length) {
      setresdata(allrestaurant);
    }
  }, [allrestaurant]);

  function topres(allrestaurant) {
    setresdata(
      allrestaurant.filter((rest) => {
        return rest.info.avgRating > 4.2;
      })
    );
    setclick1(true);
    setclick2(false);
  }
  function reset(allrestaurant) {
    setresdata(allrestaurant);
    setclick1(false);
    setclick2(true);
  }
  return (
    <div className="m-12">
      <h1 className="text-xl font-bold">
        Restaurants with online food delievery in Delhi
      </h1>
      <button
        onClick={() => {
          topres(allrestaurant);
        }}
        className={
          click1
            ? "bg-amber-200 border rounded-3xl m-4 p-4 text-2xl"
            : "border rounded-3xl m-4 p-4 text-2xl"
        }
      >
        Rating 4.2+
      </button>
      <button
        onClick={() => {
          reset(allrestaurant);
        }}
        className={
          click2
            ? "bg-amber-200 border rounded-3xl m-4 p-4 text-2xl"
            : "border rounded-3xl m-4 p-4 text-2xl"
        }
      >
        Reset
      </button>
      <div>
        <Search allrestaurants={allrestaurant} setrestaurant={setresdata} />
      </div>
      <div className="flex flex-wrap w-10/12 m-auto">
        {resdata.map((res) => {
          return <RestaurantCard restaurant={res} />;
        })}
      </div>
    </div>
  );
};

export default Body;
