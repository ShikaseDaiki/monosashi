import { FaSpinner } from "react-icons/fa";

export const LoadingIcon = () => {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <FaSpinner className="animate-spin text-4xl" />
    </div>
  );
};
