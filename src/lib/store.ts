
"use client"

import { useState, useEffect, useCallback } from 'react';
import { User, Item, Order, OrderStatus } from './types';
import { db } from '@/firebase/config';
import { 
  collection, 
  onSnapshot, 
  doc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where,
  addDoc,
  runTransaction
} from 'firebase/firestore';

export function usePlatformStore() {
  const [users, setUsers] = useState<User[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Persistence for current session user
  useEffect(() => {
    const savedUser = localStorage.getItem('mse_aggregator_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  // Real-time synchronization
  useEffect(() => {
    const unsubUsers = onSnapshot(collection(db, 'users'), (snapshot) => {
      setUsers(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as User)));
    });

    const unsubItems = onSnapshot(collection(db, 'items'), (snapshot) => {
      setItems(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Item)));
    });

    const unsubOrders = onSnapshot(collection(db, 'orders'), (snapshot) => {
      setOrders(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Order)));
      setLoading(false);
    });

    return () => {
      unsubUsers();
      unsubItems();
      unsubOrders();
    };
  }, []);

  const login = useCallback((user: User) => {
    setCurrentUser(user);
    localStorage.setItem('mse_aggregator_user', JSON.stringify(user));
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem('mse_aggregator_user');
  }, []);

  const register = useCallback(async (user: User) => {
    await setDoc(doc(db, 'users', user.id), user);
    login(user);
  }, [login]);

  const addItem = useCallback(async (item: Omit<Item, 'id' | 'createdAt' | 'updatedAt' | 'remainingQuantity'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newItem: Item = {
      ...item,
      id,
      remainingQuantity: item.totalQuantity,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await setDoc(doc(db, 'items', id), newItem);
  }, []);

  const updateItem = useCallback(async (id: string, updates: Partial<Item>) => {
    const itemRef = doc(db, 'items', id);
    await updateDoc(itemRef, { ...updates, updatedAt: new Date().toISOString() });
  }, []);

  const deleteItem = useCallback(async (id: string) => {
    const hasOrders = orders.some(o => o.itemId === id && o.status !== 'rejected');
    if (hasOrders) throw new Error('Cannot delete item with active orders');
    await deleteDoc(doc(db, 'items', id));
  }, [orders]);

  const placeOrder = useCallback(async (itemId: string, quantity: number) => {
    if (!currentUser) return;
    
    await runTransaction(db, async (transaction) => {
      const itemRef = doc(db, 'items', itemId);
      const itemDoc = await transaction.get(itemRef);
      
      if (!itemDoc.exists()) throw new Error('Item does not exist');
      
      const itemData = itemDoc.data() as Item;
      if (itemData.remainingQuantity < quantity) {
        throw new Error('Insufficient quantity available');
      }

      const orderId = Math.random().toString(36).substr(2, 9);
      const newOrder: Order = {
        id: orderId,
        itemId,
        itemName: itemData.itemName,
        mseId: currentUser.id,
        mseName: currentUser.businessName || currentUser.email,
        quantity,
        priceAtOrder: itemData.pricePerUnit,
        status: 'pending',
        completionDeadline: new Date(Date.now() + itemData.completionTimeDays * 24 * 60 * 60 * 1000).toISOString(),
        qualitySpecsSnapshot: itemData.qualitySpecs,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      transaction.update(itemRef, { 
        remainingQuantity: itemData.remainingQuantity - quantity,
        updatedAt: new Date().toISOString()
      });
      
      transaction.set(doc(db, 'orders', orderId), newOrder);
    });
  }, [currentUser]);

  const cancelOrder = useCallback(async (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (!order || order.status !== 'pending') return;

    await runTransaction(db, async (transaction) => {
      const itemRef = doc(db, 'items', order.itemId);
      const itemDoc = await transaction.get(itemRef);
      
      if (itemDoc.exists()) {
        const itemData = itemDoc.data() as Item;
        transaction.update(itemRef, { 
          remainingQuantity: itemData.remainingQuantity + order.quantity,
          updatedAt: new Date().toISOString()
        });
      }
      
      transaction.delete(doc(db, 'orders', orderId));
    });
  }, [orders]);

  const updateOrderStatus = useCallback(async (orderId: string, status: OrderStatus) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    await runTransaction(db, async (transaction) => {
      if (status === 'rejected') {
        const itemRef = doc(db, 'items', order.itemId);
        const itemDoc = await transaction.get(itemRef);
        if (itemDoc.exists()) {
          const itemData = itemDoc.data() as Item;
          transaction.update(itemRef, { 
            remainingQuantity: itemData.remainingQuantity + order.quantity,
            updatedAt: new Date().toISOString()
          });
        }
      }

      transaction.update(doc(db, 'orders', orderId), { 
        status, 
        updatedAt: new Date().toISOString() 
      });
    });
  }, [orders]);

  return {
    users,
    items,
    orders,
    currentUser,
    loading,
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
