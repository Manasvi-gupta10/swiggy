import { useParams } from "react-router-dom";
const Restaurantdetails = () => {
  const { id } = useParams();
  return <div>restaurant no. :{id}</div>;
};
export default Restaurantdetails;
