import {useEffect, useState} from 'react'
import Header from '../Header'
import CategoryTabs from '../CategoryTabs'
import DishItem from '../DishItem'

const Restaurant = () => {
  const [menuList, setMenuList] = useState([])
  const [restaurantName, setRestaurantName] = useState('')
  const [activeTab, setActiveTab] = useState(0)
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const getData = async () => {
      const response = await fetch(
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
      )
      const data = await response.json()

      setRestaurantName(data[0].restaurant_name)
      setMenuList(data[0].table_menu_list)
    }

    getData()
  }, [])

  const updateCart = value => {
    setCartCount(prev => prev + value)
  }

  if (menuList.length === 0) {
    return <p>Loading...</p>
  }

  const dishes = menuList[activeTab].category_dishes

  return (
    <div>
      <Header restaurantName={restaurantName} cartCount={cartCount} />

      <CategoryTabs
        tabs={menuList}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div>
        {dishes.map(dish => (
          <DishItem key={dish.dish_id} dish={dish} updateCart={updateCart} />
        ))}
      </div>
    </div>
  )
}

export default Restaurant
