import { ArrowRight, Users, Clipboard, Layout, Cpu, MessageSquare, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import overlayimg from '../assets/image.png';
import overlayimg1 from '../assets/image1.png';
import './ProductsGrid.css';

const ProductsGrid = () => {
  const services = [
    {
      name: 'CRMs',
      description: 'Custom CRM solutions to streamline your customer relationships and boost sales efficiency.',
      color: 'primary',
      icon: <Users className="w-6 h-6" />,
      path: '/CRMs'
    },
    {
      name: 'EHR',
      description: 'Secure and compliant Electronic Health Record systems for healthcare providers.',
      icon: <Clipboard className="w-6 h-6" />,
      path: '/EHR'
    },
    {
      name: 'Landing Pages',
      description: 'High-converting, responsive landing pages designed to capture leads.',
      color: 'primary',
      icon: <Layout className="w-6 h-6" />,
      path: '/Landing-Pages'
    },
    {
      name: 'AI Solutions',
      description: 'Leverage AI to automate processes and enhance decision-making.',
      color: 'primary',
      icon: <Cpu className="w-6 h-6" />,
      path: '/AI-Solutions'
    },
    {
      name: 'WhatsApp Automation',
      description: 'Automate customer interactions and marketing campaigns.',
      color: 'primary',
      icon: <MessageSquare className="w-6 h-6" />,
      path: '/WhatsApp-Automation'
    },
    {
      name: 'E-Commerce',
      description: 'Build scalable online stores with seamless checkout experiences and inventory management.',
      color: 'primary',
      icon: <ShoppingBag className="w-6 h-6" />,
      path: '/E-Commerce'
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
          <img src={overlayimg} alt="overlay-image" className='overlay-image img-left'/>
          <img src={overlayimg1}alt="overlay-image" className='overlay-image img-right'/>
          {services.map((service, index) => (
            <Link 
              key={index} 
              to={service.path}
              className="product-card"
              // style={{
              //   textDecoration: 'none',
              //   background: 'rgba(255, 255, 255, 0.05)',
              //   border: '1px solid rgba(255, 255, 255, 0.1)',
              //   padding: '2rem',
              //   borderRadius: '1rem',
              //   display: 'flex',
              //   justifyContent: 'space-between',
              //   alignItems: 'flex-start',
              //   cursor: 'pointer',
              //   transition: 'all 0.3s'
              // }}
              // onMouseOver={(e) => {
              //   e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
              //   e.currentTarget.style.transform = 'translateY(-2px)';
              // }}
              // onMouseOut={(e) => {
              //   e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
              //   e.currentTarget.style.transform = 'translateY(0)';
              // }}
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
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsGrid;