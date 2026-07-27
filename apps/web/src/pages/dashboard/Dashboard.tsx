import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { walletAPI, plansAPI } from '../../services/api';
import { useAuthStore } from '../../store/auth';

export default function Dashboard() {
  const { user } = useAuthStore();
  
  const { data: walletData } = useQuery({
    queryKey: ['wallet'],
    queryFn: () => walletAPI.getBalance()
  });

  const { data: planData } = useQuery({
    queryKey: ['subscription'],
    queryFn: () => plansAPI.getCurrentSubscription()
  });

  return (
    <div className="py-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {/* Welcome Card */}
        <div className="col-span-full bg-white rounded-lg shadow p-6">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.firstName}!</h1>
          <p className="text-gray-600 mt-2">Here's what's happening with your account today.</p>
        </div>

        {/* Wallet Card */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Wallet Balance</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            ₹{walletData?.data?.balance || 0}
          </p>
          <a href="/dashboard/wallet" className="text-blue-600 text-sm mt-2 hover:underline">
            View wallet →
          </a>
        </div>

        {/* Credits Card */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Current Credits</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {planData?.data?.currentCredits || 0}
          </p>
          <a href="/dashboard/plans" className="text-blue-600 text-sm mt-2 hover:underline">
            Upgrade plan →
          </a>
        </div>

        {/* Plan Card */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Current Plan</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {planData?.data?.plan || 'Free'}
          </p>
          <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded mt-2">
            {planData?.data?.status === 'active' ? 'Active' : 'Inactive'}
          </span>
        </div>

        {/* Used Credits Card */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-medium">Used Credits</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {planData?.data?.usedCredits || 0}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
            <div
              className="bg-blue-600 h-2 rounded-full"
              style={{
                width: `${(planData?.data?.usedCredits || 0) / (planData?.data?.currentCredits || 1) * 100}%`
              }}
            />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/dashboard/services"
            className="bg-blue-50 border border-blue-200 rounded-lg p-4 hover:bg-blue-100 transition"
          >
            <h3 className="font-semibold text-gray-900">Use Services</h3>
            <p className="text-sm text-gray-600 mt-1">Access our suite of tools and services</p>
          </a>
          <a
            href="/dashboard/wallet"
            className="bg-green-50 border border-green-200 rounded-lg p-4 hover:bg-green-100 transition"
          >
            <h3 className="font-semibold text-gray-900">Add Money</h3>
            <p className="text-sm text-gray-600 mt-1">Recharge your wallet</p>
          </a>
          <a
            href="/dashboard/profile"
            className="bg-purple-50 border border-purple-200 rounded-lg p-4 hover:bg-purple-100 transition"
          >
            <h3 className="font-semibold text-gray-900">My Profile</h3>
            <p className="text-sm text-gray-600 mt-1">View and edit your details</p>
          </a>
        </div>
      </div>
    </div>
  );
}
