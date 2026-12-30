import { RiLoader4Line } from "react-icons/ri";

export const LoadingIcon = () => {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <RiLoader4Line className="animate-spin text-4xl" />
    </div>
  );
};
