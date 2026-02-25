import React from 'react'
import './Sidebar.css'
import add_product_icon from '../Assets/Product_Cart.svg'
import list_product_icon from '../Assets/Product_list_icon.svg'
import order_icon from '../Assets/order_icon.png'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='sidebar'>

      <Link to='/addproduct' style={{ textDecoration: 'none' }}>
        <div className="sidebar-item">
          <img src={add_product_icon} alt="" />
          <p>Add Product</p>
        </div>
      </Link>

      <Link to='/listproduct' style={{ textDecoration: 'none' }}>
        <div className="sidebar-item">
          <img src={list_product_icon} alt="" />
          <p>Product List</p>
        </div>
      </Link>

      {/* NEW CUSTOMER ORDERS ROUTE */}

      <Link to='/orders' style={{ textDecoration: 'none' }}>
        <div className="sidebar-item">
          <img src={order_icon} className='ordericon' alt="" />
          <p>Customer Orders</p>
        </div>
      </Link>

    </div>
  )
}

export default Sidebar