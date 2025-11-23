import { ArrowRight } from 'lucide-react';
import './ProductsGrid.css';

const ProductsGrid = () => {
  const products = [
    {
      name: 'Heat Pumps',
      description: 'Efficient heating solutions for your home.',
      color: 'primary',
    },
    {
      name: 'EV Chargers',
      description: 'Charge your electric vehicle at home.',
      color: 'light',
    },
    {
      name: 'Solar Panels',
      description: 'Clean & renewable energy.',
      color: 'primary',
    },
    {
      name: 'Virtual Plants',
      description: 'VPP. Community-driven energy networks.',
      color: 'primary',
    },
    {
      name: 'Commercial Solar',
      description: 'Scalable solar solutions for businesses.',
      color: 'primary',
    },
    {
      name: 'Solar Batteries',
      description: 'Store and manage your clean energy.',
      color: 'primary',
    },
  ];

  return (
    <section className="products-grid">
      <div className="products-container">
        <div className="products-header">
          <h2 className="products-title">
            Transforming energy for<br />
            <span className="title-accent">greener tomorrow</span>
          </h2>
          <p className="products-description">
            Power your home with sustainable, renewable energy solutions from Wingly. 
            Choose from a diverse range of products crafted to meet your needs.
          </p>
        </div>

        <div className="products-list">
          {products.map((product, index) => (
            <div 
              key={index} 
              className={`product-card ${product.color === 'light' ? 'product-card-light' : ''}`}
            >
              <div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
              </div>
              <ArrowRight className="product-arrow" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsGrid;
