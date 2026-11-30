import { createContext, useContext, useState } from "react";

const IceCreamContext = createContext();

export const IceCreamProvider = ({ children }) => {
  const [iceCreams, setIceCreams] = useState([
    { id: 1, name: "Vainilla", price: 3500, quantity: 50 },
    { id: 2, name: "Chocolate", price: 4000, quantity: 45 },
    { id: 3, name: "Fresa", price: 3800, quantity: 30 }
  ]);
  const [orders, setOrders] = useState([]);

  const addIceCream = (newIceCream) => {
    const id = Date.now();
    setIceCreams([...iceCreams, { id, ...newIceCream }]);
  };

  const updateQuantity = (id, cantidad) => {
    setIceCreams(iceCreams.map(ice =>
      ice.id === id ? { ...ice, quantity: ice.quantity - cantidad } : ice
    ));
  };

  const addToOrder = (iceCream, cantidad) => {
    const orderItem = {
      id: Date.now(),
      name: iceCream.name,
      price: iceCream.price,
      cantidad,
      subtotal: iceCream.price * cantidad
    };
    setOrders([...orders, orderItem]);
    updateQuantity(iceCream.id, cantidad);
  };

  const removeOrderItem = (orderId) => {
    setOrders(orders.filter(item => item.id !== orderId));
  };

  return (
    <IceCreamContext.Provider value={{
      iceCreams,
      addIceCream,
      orders,
      addToOrder,
      removeOrderItem
    }}>
      {children}
    </IceCreamContext.Provider>
  );
};

export const useIceCream = () => useContext(IceCreamContext);
