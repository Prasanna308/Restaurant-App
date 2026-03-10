const CategoryTabs = ({tabs, activeTab, setActiveTab}) => (
  <div className="tabs-container">
    {tabs.map((each, index) => (
      <button key={each.menu_category_id} onClick={() => setActiveTab(index)}>
        {each.menu_category}
      </button>
    ))}
  </div>
)

export default CategoryTabs
