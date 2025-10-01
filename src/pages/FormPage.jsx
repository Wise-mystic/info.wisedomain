
    import React, { useState, useEffect } from 'react';
    import { Helmet } from 'react-helmet-async';
    import { motion, AnimatePresence } from 'framer-motion';
    import { ChevronRight, ChevronLeft, Check, Loader2 } from 'lucide-react';
    import { Button } from '@/components/ui/button';
    import { Toaster } from '@/components/ui/toaster';
    import { toast } from '@/components/ui/use-toast';
    import { supabase } from '@/lib/customSupabaseClient';
    import GeneralInformation from '@/components/sections/GeneralInformation';
    import PagesContent from '@/components/sections/PagesContent';
    import DesignBranding from '@/components/sections/DesignBranding';
    import FeaturesFunction from '@/components/sections/FeaturesFunction';
    import TechnicalSetup from '@/components/sections/TechnicalSetup';
    import ContentMedia from '@/components/sections/ContentMedia';
    import MaintenanceGrowth from '@/components/sections/MaintenanceGrowth';
    import TimelineBudget from '@/components/sections/TimelineBudget';
    import LegalPermissions from '@/components/sections/LegalPermissions';
    import ReviewSubmit from '@/components/sections/ReviewSubmit';

    const SECTIONS = [
      { id: 'general', title: 'General Information', component: GeneralInformation },
      { id: 'pages', title: 'Pages & Content', component: PagesContent },
      { id: 'design', title: 'Design & Branding', component: DesignBranding },
      { id: 'features', title: 'Features & Functions', component: FeaturesFunction },
      { id: 'technical', title: 'Technical Setup', component: TechnicalSetup },
      { id: 'content', title: 'Content & Media', component: ContentMedia },
      { id: 'maintenance', title: 'Maintenance & Growth', component: MaintenanceGrowth },
      { id: 'timeline', title: 'Timeline & Budget', component: TimelineBudget },
      { id: 'legal', title: 'Legal & Permissions', component: LegalPermissions },
      { id: 'review', title: 'Review & Submit', component: ReviewSubmit }
    ];

    function FormPage() {
      const [currentStep, setCurrentStep] = useState(0);
      const [formData, setFormData] = useState({});
      const [isSubmitting, setIsSubmitting] = useState(false);
      const [submissionComplete, setSubmissionComplete] = useState(false);

      useEffect(() => {
        const saved = localStorage.getItem('churchFormData');
        if (saved) {
          setFormData(JSON.parse(saved));
        }
      }, []);

      useEffect(() => {
        if (Object.keys(formData).length > 0) {
          localStorage.setItem('churchFormData', JSON.stringify(formData));
        }
      }, [formData]);

      const updateFormData = (section, data) => {
        setFormData(prev => ({
          ...prev,
          [section]: data
        }));
      };

      const handleNext = () => {
        if (currentStep < SECTIONS.length - 1) {
          setCurrentStep(prev => prev + 1);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      };

      const handlePrevious = () => {
        if (currentStep > 0) {
          setCurrentStep(prev => prev - 1);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      };

      const handleSubmit = async () => {
        setIsSubmitting(true);
        const { error } = await supabase
          .from('form_submissions')
          .insert([{ form_data: formData }]);

        setIsSubmitting(false);

        if (error) {
          toast({
            variant: "destructive",
            title: "Submission Failed",
            description: "There was a problem saving your form. Please try again.",
          });
        } else {
          setSubmissionComplete(true);
          localStorage.removeItem('churchFormData');
          toast({
            title: "Submission Successful!",
            description: "Thank you! We've received your information.",
          });
        }
      };

      if (submissionComplete) {
        return (
          <div className="min-h-screen flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-2xl w-full glass-effect rounded-3xl shadow-2xl p-8 md:p-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-blue-500 rounded-full mb-4"
              >
                <Check className="w-10 h-10 text-white" />
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Thank You!
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed mt-4">
                Your information has been submitted successfully. We will review your responses and get back to you soon.
              </p>
            </motion.div>
          </div>
        );
      }

      const CurrentSection = SECTIONS[currentStep].component;
      const progress = ((currentStep + 1) / SECTIONS.length) * 100;

      return (
        <>
          <Helmet>
            <title>{`Church Website Information Form - Step ${currentStep + 1}`}</title>
            <meta name="description" content={`Complete step ${currentStep + 1}: ${SECTIONS[currentStep].title}`} />
          </Helmet>
          
          <div className="min-h-screen py-8 px-4">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">
                    Step {currentStep + 1} of {SECTIONS.length}
                  </span>
                  <span className="text-sm font-medium text-gray-600">
                    {Math.round(progress)}% Complete
                  </span>
                </div>
                <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 to-green-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              <div className="mb-6 flex flex-wrap gap-2">
                {SECTIONS.map((section, index) => (
                  <button
                    key={section.id}
                    onClick={() => setCurrentStep(index)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      index === currentStep
                        ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white shadow-md'
                        : index < currentStep
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {index < currentStep && <Check className="inline w-3 h-3 mr-1" />}
                    {section.title}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="glass-effect rounded-2xl shadow-xl p-6 md:p-8 mb-6"
                >
                  <CurrentSection
                    data={formData[SECTIONS[currentStep].id] || {}}
                    updateData={(data) => updateFormData(SECTIONS[currentStep].id, data)}
                    allData={formData}
                    onSubmit={handleSubmit}
                    isSubmitting={isSubmitting}
                  />
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-between items-center">
                <Button
                  onClick={handlePrevious}
                  disabled={currentStep === 0}
                  variant="outline"
                  className="rounded-full"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>

                {currentStep < SECTIONS.length - 1 ? (
                  <Button
                    onClick={handleNext}
                    className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white rounded-full"
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : null}
              </div>
            </div>
            <Toaster />
          </div>
        </>
      );
    }

    export default FormPage;
  