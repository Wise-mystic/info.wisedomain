import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, UserCog } from 'lucide-react';
const App = () => {
  return <>
          <Helmet>
            <title>Welcome - Church Website Project</title>
            <meta name="description" content="Client questionnaire and admin portal for church website projects." />
          </Helmet>
          <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-blue-50 via-green-50 to-blue-100">
            <motion.div initial={{
        opacity: 0,
        y: -20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.5
      }} className="absolute top-6 right-6">
              <Button asChild variant="ghost">
                <Link to="/signin">
                  <UserCog className="mr-2 h-4 w-4" />
                  Admin Login
                </Link>
              </Button>
            </motion.div>

            <motion.div initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.7,
        delay: 0.2,
        type: 'spring',
        stiffness: 100
      }} className="max-w-3xl">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-green-500 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-lg">
                <img alt="Stylized church icon" class="w-14 h-14 text-white" src="https://horizons-cdn.hostinger.com/3533e852-3fac-4a2e-858d-1dc61cb6321c/ai-generated-8600917_1280-uhmEE.jpg" />
              </div>

              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-4">
                Let's Build Your Digital Sanctuary
              </h1>

              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
                Welcome! To begin creating a beautiful and effective website for your church, please start by filling out our information form.
              </p>

              <motion.div whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }}>
                <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all">
                  <Link to="/fill-form" state={{
              fromLanding: true
            }}>
                    Start the Questionnaire
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
              </motion.div>
            </motion.div>

            <footer className="absolute bottom-6 text-center w-full">
              <p className="text-gray-500 text-sm">
                A streamlined process to bring your vision to life.
              </p>
            </footer>
          </div>
        </>;
};
export default App;