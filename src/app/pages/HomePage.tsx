import React from 'react';
import { Layout } from '../layout/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { CreditCard, Download, Activity, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70"
            >
              Dashboard
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted mt-2"
            >
              Overview of your application metrics and status.
            </motion.p>
          </div>
          <Button>
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'Total Revenue', value: '$45,231.89', change: '+20.1%', icon: CreditCard, color: 'text-primary' },
            { label: 'Active Users', value: '+2350', change: '+180.1%', icon: Activity, color: 'text-accent' },
            { label: 'New Signups', value: '+12,234', change: '+19%', icon: ArrowRight, color: 'text-green-500' },
          ].map((stat, i) => (
            <Card key={i} className="group hover:-translate-y-1 transition-transform duration-300 backdrop-blur-xl bg-surface/50">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-muted text-sm font-medium">{stat.label}</p>
                  <h3 className="text-3xl font-bold mt-2 text-foreground">{stat.value}</h3>
                  <p className="text-green-400 text-sm mt-2 font-medium bg-green-400/10 inline-block px-2 py-0.5 rounded-full">{stat.change} limit</p>
                </div>
                <div className={`p-3 rounded-xl bg-surface shadow-inner border border-white/5 ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Content Area */}
        <Card className="min-h-[400px] flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Recent Activity</h2>
            <Button variant="ghost" size="sm">View all</Button>
          </div>
          
          <div className="flex-1 border border-border rounded-xl bg-surface/40 overflow-hidden relative group flex items-center justify-center min-h-[300px]">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-accent/5" />
            <div className="text-center relative z-10 flex flex-col items-center gap-3">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center border-white/10 shadow-xl shadow-primary/10">
                <Activity className="w-6 h-6 text-muted" />
              </div>
              <p className="text-muted text-sm">No new activity to show</p>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
}