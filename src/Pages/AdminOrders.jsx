import React, { useState } from "react";
import AdminCustomers from "./AdminCustomers";
import AdminCustomerOrders from "./AdminCustomerOrders";

const AdminOrders = () => {
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  return (
    <>
      {!selectedCustomer ? (
        <AdminCustomers onSelectCustomer={setSelectedCustomer} />
      ) : (
        <AdminCustomerOrders
          customer={selectedCustomer}
          onBack={() => setSelectedCustomer(null)}
        />
      )}
    </>
  );
};

export default AdminOrders;