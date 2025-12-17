import React from 'react';
import product from './product';

const ImageComponent = () => {
  return <img src={product.image} alt={product.name} className="img-fluid" />;
};

export default ImageComponent;