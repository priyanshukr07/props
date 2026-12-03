import React from 'react'

const ProductCard = ({title, image, colors, discount}) => {
  return (
    <div className='card-container'>
        <div className="image">
            <img src={image} alt="shoes" />
        </div>
        <div className="colors">{colors} Colors</div>
        <div className="title">{title}</div>
        <div className="discount">Extra {discount}% off auto applied at 
            checkout</div>
    </div>
  )
}


export default ProductCard