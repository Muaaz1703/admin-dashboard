import React from 'react';

export interface StatCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: React.ReactNode;
  color: string;
}

export interface Order {
  id: string;
  customer: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'Cancelled';
  date: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
  joined: string;
}
