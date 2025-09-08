import React, { useContext } from 'react'
import './Fooditem.css'
import { assets } from '../../assets/assets'
import { StoreContext } from '../../context/StoreContext'

const Fooditem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  const stringId = String(id); // ✅ id ko string me convert kiya, safer hai

  return (
    <div className='food-item'>
      <div className="food-item-img-container">
        <img className='food-item-image' src={image} alt="" />

        {/* ✅ Correct condition - agar item cart me hai to counter dikhayega */}
        {cartItems[stringId] ? (
          <div className='food-item-counter'>
            <img
              onClick={() => removeFromCart(stringId)}
              src={assets.remove_icon_red}
              alt="remove"
            />
            <p>{cartItems[stringId]}</p>
            <img
              onClick={() => addToCart(stringId)}
              src={assets.add_icon_green}
              alt="add"
            />
          </div>
        ) : (
          <img
            className='add'
            onClick={() => addToCart(stringId)}
            src={assets.add_icon_white}
            alt="add"
          />
        )}
      </div>

      <div className="food-item-info">
        <div className="food-item-name-routing">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  )
}

export default Fooditem
