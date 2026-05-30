import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import useFaceDetection from '../../hooks/useFaceDetection';

export default function MoodScanner({ onMoodDetected, onManualFallback }) {
  const {
    videoRef,
    isInitializing,
    cameraError,
    detectionStatus,
    startCamera,
    startScanning
  } = useFaceDetection();

  useEffect(() => {
    // Start camera immediately on mount
    startCamera();
  }, [startCamera]);

  useEffect(() => {
    if (cameraError) {
      onManualFallback();
    }
  }, [cameraError, onManualFallback]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[65vh] w-full max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-mindcare-textPrimary mb-4">
          Mari lihat apa yang kamu rasakan 🌿
        </h2>
        <p className="text-mindcare-textSecondary text-lg font-medium">
          Tatap kamera secara alami. Kami akan mendeteksi suasana hatimu untuk menyesuaikan jurnalmu.
        </p>
      </div>

      <div className="relative w-80 h-80 mb-12">
        {/* Soft rounded frame with pulsing border when scanning */}
        <motion.div 
          animate={detectionStatus === 'scanning' ? {
            boxShadow: ['0px 0px 0px 0px rgba(181,196,177,0.4)', '0px 0px 0px 20px rgba(181,196,177,0)'],
          } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute inset-0 rounded-[64px] border-8 border-white overflow-hidden z-10 bg-mindcare-bg shadow-xl"
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover transform -scale-x-100"
          />
          
          {isInitializing && (
            <div className="absolute inset-0 flex items-center justify-center bg-mindcare-bg/80 backdrop-blur-sm z-20">
              <span className="text-lg font-bold text-mindcare-textSecondary animate-pulse">
                Menyiapkan kamera...
              </span>
            </div>
          )}
        </motion.div>
      </div>

      <div className="w-full flex flex-col gap-4 px-4 max-w-sm">
        {detectionStatus === 'ready' && (
          <Button onClick={() => startScanning(onMoodDetected)} variant="primary" className="w-full py-4 text-lg">
            Deteksi Mood Saya
          </Button>
        )}
        
        {detectionStatus === 'scanning' && (
          <Button disabled variant="primary" className="w-full opacity-80 py-4 text-lg">
            Mendeteksi...
          </Button>
        )}

        <Button onClick={onManualFallback} variant="ghost" className="w-full py-4 text-lg">
          Lewati & Pilih Manual
        </Button>
      </div>
    </div>
  );
}


MoodScanner.propTypes = {
  onMoodDetected: PropTypes.func.isRequired,
  onManualFallback: PropTypes.func.isRequired
};
