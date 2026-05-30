import { useState, useRef, useEffect, useCallback } from 'react';
import * as faceapi from 'face-api.js';

let modelsLoaded = false;
let loadPromise = null;

export default function useFaceDetection() {
  const [isInitializing, setIsInitializing] = useState(true);
  const [cameraError, setCameraError] = useState(false);
  const [detectionStatus, setDetectionStatus] = useState('initializing'); // 'initializing', 'ready', 'scanning', 'done', 'error'
  
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const detectIntervalRef = useRef(null);
  const timeoutRef = useRef(null);

  const loadModels = async () => {
    if (modelsLoaded) return true;
    if (loadPromise) return loadPromise;

    loadPromise = new Promise(async (resolve) => {
      try {
        const MODEL_URL = '/models';
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
        ]);
        modelsLoaded = true;
        resolve(true);
      } catch (err) {
        console.error("Error loading face-api models:", err);
        resolve(false);
      }
    });

    return loadPromise;
  };

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        track.stop();
      });
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    if (detectIntervalRef.current) {
      clearInterval(detectIntervalRef.current);
      detectIntervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const startCamera = async () => {
    try {
      setDetectionStatus('initializing');
      setCameraError(false);
      
      const success = await loadModels();
      if (!success) {
        setCameraError(true);
        setDetectionStatus('error');
        setIsInitializing(false);
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } } 
      });
      
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setIsInitializing(false);
      setDetectionStatus('ready');
    } catch (err) {
      console.warn("Camera access denied or failed:", err);
      setCameraError(true);
      setDetectionStatus('error');
      setIsInitializing(false);
    }
  };

  const startScanning = useCallback((onComplete) => {
    if (!videoRef.current || detectionStatus === 'scanning') return;
    
    setDetectionStatus('scanning');
    
    let expressionsHistory = [];
    
    // Safety timeout: if 5 seconds pass without a conclusive result, return a fallback.
    timeoutRef.current = setTimeout(() => {
      if (detectIntervalRef.current) clearInterval(detectIntervalRef.current);
      stopCamera();
      setDetectionStatus('done');
      onComplete('neutral', 'timeout'); // fallback to neutral
    }, 5000);

    detectIntervalRef.current = setInterval(async () => {
      if (!videoRef.current) return;
      
      const detection = await faceapi
        .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

      if (detection) {
        const expressions = detection.expressions;
        // Find dominant expression
        const dominant = Object.keys(expressions).reduce((a, b) => expressions[a] > expressions[b] ? a : b);
        expressionsHistory.push(dominant);
        
        // Once we have 5 readings, determine the most common
        if (expressionsHistory.length >= 5) {
          clearInterval(detectIntervalRef.current);
          clearTimeout(timeoutRef.current);
          
          const counts = expressionsHistory.reduce((acc, exp) => {
            acc[exp] = (acc[exp] || 0) + 1;
            return acc;
          }, {});
          
          const finalExpression = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
          
          // Map to 4 core moods
          let mappedMood = 'neutral';
          if (['happy'].includes(finalExpression)) mappedMood = 'happy';
          else if (['sad', 'fearful'].includes(finalExpression)) mappedMood = 'sad';
          else if (['angry', 'disgusted'].includes(finalExpression)) mappedMood = 'angry';
          else mappedMood = 'neutral'; // includes neutral, surprised

          stopCamera();
          setDetectionStatus('done');
          onComplete(mappedMood, 'success');
        }
      }
    }, 400); // Check every 400ms to reduce CPU load

  }, [detectionStatus, stopCamera]);

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  return {
    videoRef,
    isInitializing,
    cameraError,
    detectionStatus,
    startCamera,
    startScanning,
    stopCamera
  };
}
