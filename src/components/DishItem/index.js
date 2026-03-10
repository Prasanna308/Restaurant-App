import {useState} from 'react'

const DishItem = ({dish, updateCart}) => {
  const [count, setCount] = useState(0)

  const increase = () => {
    setCount(prev => prev + 1)
    updateCart(1)
  }

  const decrease = () => {
    if (count > 0) {
      setCount(prev => prev - 1)
      updateCart(-1)
    }
  }

  return (
    <div className="dish-card">
      <h1>{dish.dish_name}</h1>

      <p>
        {dish.dish_currency} {dish.dish_price}
      </p>

      <p>{dish.dish_description}</p>

      <p>{dish.dish_calories} calories</p>

      <img src={dish.dish_image} alt={dish.dish_name} width="100" />

      {!dish.dish_Availability ? (
        <p>Not available</p>
      ) : (
        <div>
          <button onClick={decrease}>-</button>
          <p>{count}</p>
          <button onClick={increase}>+</button>
        </div>
      )}

      {dish.addonCat.length > 0 && <p>Customizations available</p>}
    </div>
  )
}

export default DishItem
