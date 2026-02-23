import { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};
const Card = ({ children, className = "" }: CardProps) => (
  <div className={`bg-white p-6 rounded-lg shadow-lg ${className}`}>
    {children}
  </div>
);

export default Card;
