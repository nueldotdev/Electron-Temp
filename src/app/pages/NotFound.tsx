import React from 'react';
import { Layout } from '../layout/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Ghost, Home, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="flex items-center justify-center min-h-[70vh]">
        <Card className="max-w-md w-full text-center relative overflow-hidden group">
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative z-10 flex flex-col items-center gap-6 py-8">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="w-24 h-24 rounded-full glass border border-white/10 flex items-center justify-center shadow-2xl shadow-primary/20"
            >
              <Ghost className="w-12 h-12 text-primary" />
            </motion.div>
            
            <div className="space-y-2">
              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent"
              >
                404
              </motion.h1>
              <motion.h2 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-semibold text-foreground"
              >
                Page Not Found
              </motion.h2>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-muted"
              >
                The page you're looking for doesn't exist or has been moved.
              </motion.p>
            </div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex justify-center gap-4 mt-4 w-full"
            >
              <Button variant="secondary" onClick={() => navigate(-1)}>
                <ArrowLeft className="w-4 h-4" />
                Go Back
              </Button>
              <Button onClick={() => navigate('/')}>
                <Home className="w-4 h-4" />
                Home
              </Button>
            </motion.div>
          </div>
        </Card>
      </div>
    </Layout>
  );
};