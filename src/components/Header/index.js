const Header = ({restaurantName, cartCount}) => (
  <div className="header">
    <h1>{restaurantName}</h1>

    <div className="orders">
      <p>My Orders</p>
      <p>{cartCount}</p>
    </div>
  </div>
)

export default Header
