import React, { useEffect, useState } from "react";
import { backend_url } from "../App";
import "./CSS/AdminCustomers.css";

const AdminCustomers = ({ onSelectCustomer }) => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetch(`${backend_url}/admin/orders`)
      .then(res => res.json())
      .then(data => {
        const unique = {};
        data.forEach(order => {
          unique[order.userId._id] = order.userId;
        });
        setCustomers(Object.values(unique));
      });
  }, []);

  return (
    <div className="admin-customers">
      <h2 className="page-title">Customers</h2>

      <div className="customer-list">
        {customers.map(user => (
          <div
            key={user._id}
            className="customer-card"
            onClick={() => onSelectCustomer(user)}
          >
            <div className="customer-left">
              <div className="customer-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>

              <div className="customer-info">
                <p className="customer-name">{user.name}</p>
                <p className="customer-email">{user.email}</p>
              </div>
            </div>

            <span className="view-orders">View Orders →</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminCustomers;