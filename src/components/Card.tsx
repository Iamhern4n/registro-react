import React from "react";
import "../App.scss";

type CardProps = {
  title?: string; 
  children: React.ReactNode; 
};

export default function Card({ title, children }: CardProps) {
  return (
    <div className="card">
      {title && <h3 className="card-title">{title}</h3>}
      <div className="card-content">{children}</div>
    </div>
  );
}
