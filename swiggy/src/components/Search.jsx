const Search = ({ allrestaurants, setrestaurant }) => {
  function handlesearch(text) {
    setrestaurant(
      allrestaurants.filter((res) => {
        return res.info.name.toLowerCase().includes(text.toLowerCase());
      })
    );
  }
  return (
    <div>
      <input
        className=" m-8 border text-2xl rounded-2xl p-2"
        placeholder="Search restaurants"
        type="text"
        onChange={(e) => {
          handlesearch(e.target.value);
        }}
      />
    </div>
  );
};

export default Search;
