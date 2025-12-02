import { useSelector } from "react-redux";

const DisplayCounter = () => {
  const counterObj = useSelector((state) => state.counter);

  return (
    <p className="lead mb-4">Counter Current Value: {counterObj.counterVal}</p>
  );
};

export default DisplayCounter;
