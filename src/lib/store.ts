"use client"

import { useState, useEffect, useCallback } from 'react';
import { User, Item, Order, UserRole, OrderStatus } from './types';

const STORAGE_KEY = 'quantumlink_data';

interface PlatformData {
  users: User[];
  items: Item[];
  orders: Order[];
}

const DEFAULT_DATA: PlatformData = {
  users: [
    { id: 'admin1', email: 'admin@quantumlink.com', role: 'admin' },
    { id: 'mse1', email: 'mse@startup.in', role: 'mse', businessName: 'TechFabricators MSE', gstNumber: '22AAAAA0000A1Z5' }
  ],
  items: [
    {
      id: 'item1',
      itemName: 'Steel Rods (IS 1786)',
      totalQuantity: 500,
      remainingQuantity: 450,
      qualitySpecs: 'High tensile strength, grade Fe 500D.',
      completionTimeDays: 30,
      pricePerUnit: 500,
      isActive: true,
      visibleToMSEs: [],
      createdBy: 'admin1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],
  orders: [
    {
      id: 'order1',
      itemId: 'item1',
      itemName: 'Steel Rods (IS 1786)',
      mseId: 'mse1',
      mseName: 'TechFabricators MSE',
      quantity: 50,
      priceAtOrder: 500,
      status: 'pending',
      completionDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      qualitySpecsSnapshot: 'High tensile strength, grade Fe 500D.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]
};

export function usePlatformStore() {
  const [data, setData] = useState<PlatformData>(DEFAULT_DATA);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setData(JSON.parse(saved));
    }
    
    const savedUser = localStorage.getItem('quantumlink_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }

    // "Socket.IO" simulation: Listen for changes in other tabs
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        setData(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const persist = useCallback((newData: PlatformData) => {
    setData(newData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
  }, []);

  const login = useCallback((user: User) => {
    setCurrentUser(user);
    localStorage.setItem('quantumlink_user', JSON.stringify(user));
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('quantumlink_user');
  }, []);

  const register = useCallback((user: User) => {
    const newData = { ...data, users: [...data.users, user] };
    persist(newData);
    login(user);
  }, [data, persist, login]);

  // Admin: Item Management
  const addItem = useCallback((item: Omit<Item, 'id' | 'createdAt' | 'updatedAt' | 'remainingQuantity'>) => {
    const newItem: Item = {
      ...item,
      id: Math.random().toString(36).substr(2, 9),
      remainingQuantity: item.totalQuantity,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    persist({ ...data, items: [...data.items, newItem] });
  }, [data, persist]);

  const updateItem = useCallback((id: string, updates: Partial<Item>) => {
    const items = data.items.map(it => {
      if (it.id === id) {
        const updated = { ...it, ...updates, updatedAt: new Date().toISOString() };
        // If totalQuantity changed, we might need to adjust remainingQuantity logic, 
        // but typically remainingQuantity is managed by orders.
        return updated;
      }
      return it;
    });
    persist({ ...data, items });
  }, [data, persist]);

  const deleteItem = useCallback((id: string) => {
    const hasOrders = data.orders.some(o => o.itemId === id && o.status !== 'rejected');
    if (hasOrders) throw new Error('Cannot delete item with active orders');
    persist({ ...data, items: data.items.filter(it => it.id !== id) });
  }, [data, persist]);

  // MSE: Ordering
  const placeOrder = useCallback((itemId: string, quantity: number) => {
    if (!currentUser) return;
    
    const item = data.items.find(it => it.id === itemId);
    if (!item || item.remainingQuantity < quantity) {
      throw new Error('Insufficient quantity available');
    }

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      itemId,
      itemName: item.itemName,
      mseId: currentUser.id,
      mseName: currentUser.businessName || currentUser.email,
      quantity,
      priceAtOrder: item.pricePerUnit,
      status: 'pending',
      completionDeadline: new Date(Date.now() + item.completionTimeDays * 24 * 60 * 60 * 1000).toISOString(),
      qualitySpecsSnapshot: item.qualitySpecs,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const newItems = data.items.map(it => 
      it.id === itemId ? { ...it, remainingQuantity: it.remainingQuantity - quantity } : it
    );

    persist({ ...data, items: newItems, orders: [newOrder, ...data.orders] });
  }, [data, currentUser, persist]);

  const cancelOrder = useCallback((orderId: string) => {
    const order = data.orders.find(o => o.id === orderId);
    if (!order || order.status !== 'pending') return;

    const newItems = data.items.map(it => 
      it.id === order.itemId ? { ...it, remainingQuantity: it.remainingQuantity + order.quantity } : it
    );

    persist({ 
      ...data, 
      items: newItems, 
      orders: data.orders.filter(o => o.id !== orderId) 
    });
  }, [data, persist]);

  // Admin: Order Processing
  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    const order = data.orders.find(o => o.id === orderId);
    if (!order) return;

    let newItems = [...data.items];
    if (status === 'rejected') {
      // Return quantity to stock
      newItems = data.items.map(it => 
        it.id === order.itemId ? { ...it, remainingQuantity: it.remainingQuantity + order.quantity } : it
      );
    }

    const newOrders = data.orders.map(o => 
      o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
    );

    persist({ ...data, items: newItems, orders: newOrders });
  }, [data, persist]);

  return {
    ...data,
    currentUser,
    login,
    logout,
    register,
    addItem,
    updateItem,
    deleteItem,
    placeOrder,
    cancelOrder,
    updateOrderStatus
  };
}
