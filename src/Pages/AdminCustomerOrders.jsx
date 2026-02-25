import React, { useEffect, useState } from "react";
import { backend_url, currency } from "../App";
import "./CSS/AdminOrders.css";

const STATUSES = [
  "Pending",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Cancelled"
];

const AdminCustomerOrders = ({ customer, onBack }) => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const res = await fetch(`${backend_url}/admin/orders`);
    const data = await res.json();

    const customerOrders = data.filter(
      order => order.userId._id === customer._id
    );

    setOrders(customerOrders);
  };

  const updateStatus = async (orderId, status) => {
    await fetch(`${backend_url}/admin/order/status/${orderId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ status })
    });

    fetchOrders();
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="admin-orders">
      <button className="back-btn" onClick={onBack}>← Back</button>

      <h2 className="page-title">{customer.name} — Orders</h2>

      {orders.map(order => (
        <div key={order._id} className="order-card">

          <div className="order-header">
            <span><b>Order ID:</b> {order.orderId}</span>
            <span><b>Total:</b> {currency}{order.totalAmount}</span>
          </div>

          <div className="items">
            {order.items.map((item, i) => (
              <div key={i} className="item">
                <img src={item.image} alt="" />
                <span>{item.name} × {item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="status-actions">
            {STATUSES.map(status => (
              <button
                key={status}
                className={`status-btn ${
                  order.status === status ? "active" : ""
                }`}
                onClick={() => updateStatus(order._id, status)}
              >
                {status}
              </button>
            ))}
          </div>

        </div>
      ))}
    </div>
  );
};

export default AdminCustomerOrders;