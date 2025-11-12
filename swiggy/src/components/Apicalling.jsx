import React, { useEffect, useState } from "react";
import axios from "axios";

const Apicalling = () => {
  const [restaurants, setrestaurants] = useState([]);

  //empty array means phle bar jb first time render hua tbh use eefct chelga
  useEffect(() => {
    const api =
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=27.49870&lng=77.66690&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";
    async function calling() {
      let res = await axios.get(api);
      setrestaurants(
        res.data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
      );
    }
    calling();
  }, []);

  return restaurants;
};

export default Apicalling;
