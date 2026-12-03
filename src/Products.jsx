import React from "react";
import ProductCard from "./ProductCard";

const Products = () => {
  const products = {
    p13: {
      title: "Adidas Samba OG",
      image:
        "https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=800&q=80",
      colors: 3,
      discount: 15,
    },

    p14: {
      title: "Nike Air Force 1 '07",
      image:
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      colors: 6,
      discount: 20,
    },

    p15: {
      title: "New Balance 990v6",
      image:
        "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80",
      colors: 2,
      discount: 12,
    },

    p16: {
      title: "Reebok Classic Leather",
      image:
        "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80",
      colors: 4,
      discount: 25,
    },

    p17: {
      title: "Puma Suede Classic",
      image:
        "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=800&q=80",
      colors: 5,
      discount: 30,
    },
  };

  return (
    <div className="envelope">
      {Object.values(products).map((item) => {
        return <ProductCard key={item.title} {...item} />;
      })}
    </div>
  );
};

export default Products;
