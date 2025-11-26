import { ArrowRight, Users, Clipboard, Layout, Cpu, MessageSquare } from 'lucide-react';
import './ProductsGrid.css';

const ProductsGrid = () => {
  const services = [
    {
      name: 'CRMs',
      description: 'Custom CRM solutions to streamline your customer relationships and boost sales efficiency.',
      color: 'primary',
      icon: <Users className="w-6 h-6" />
    },
    {
      name: 'EHR',
      description: 'Secure and compliant Electronic Health Record systems for healthcare providers.',
      icon: <Clipboard className="w-6 h-6" />
    },
    {
      name: 'Landing Pages',
      description: 'High-converting, responsive landing pages designed to capture leads.',
      color: 'primary',
      icon: <Layout className="w-6 h-6" />
    },
    {
      name: 'AI Solutions',
      description: 'Leverage AI to automate processes and enhance decision-making.',
      color: 'primary',
      icon: <Cpu className="w-6 h-6" />
    },
    {
      name: 'WhatsApp Automation',
      description: 'Automate customer interactions and marketing campaigns.',
      color: 'primary',
      icon: <MessageSquare className="w-6 h-6" />
    },
  ];

  return (
    <section className="products-grid">
      <div className="products-container">
        <div className="products-header">
          <h2 className="products-title">
            Digital Solutions for<br />
            <span className="title-accent">Your Business</span>
          </h2>
          <p className="products-description">
            Transform your business with our innovative technology solutions.
            We deliver cutting-edge services designed to drive growth and efficiency.
          </p>
        </div>

        <div className="products-list">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="product-card"
            >
              <div className="flex items-start">
                <div className="p-2 mr-4 rounded-lg bg-green-50 text-green-600">
                  {service.icon}
                </div>
                <div>
                  <h3 className="product-name">{service.name}</h3>
                  <p className="product-description">{service.description}</p>
                </div>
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
