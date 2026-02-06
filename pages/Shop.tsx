import React from 'react';
import Product from './Product';

const Shop: React.FC = () => {
  // Reuse the Product page layout directly.
  // Since the Shop route ('/shop') has no ID param, the Product component 
  // will automatically default to the main featured product (ID 14).
  return <Product />;
};

export default Shop;