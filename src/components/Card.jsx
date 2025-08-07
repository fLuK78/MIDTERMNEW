import React from 'react';
import { Link } from 'react-router-dom';

const Card = (props) => {
  return (
    <Link to={`/collection/${props.id}`}>
      <div className="rounded-md overflow-hidden shadow-lg bg-white hover:shadow-xl transition duration-300">
        <img className="w-full h-60 object-cover" src={props.imageUrl} alt={props.title} />
        <div className="px-6 py-4">
          <h2 className="text-center text-base font-semibold text-gray-800">
            {props.title}
          </h2>
        </div>
      </div>
    </Link>
  );
};

export default Card;
