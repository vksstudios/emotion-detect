import React, { useEffect, useRef, useState } from 'react';
import * as faceapi from '@vladmandic/face-api';
import { Camera, Image as ImageIcon, Loader2, AlertCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const FaceDetector = () => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const [initializing, setInitializing] = useState(true);
  const [isVideoActive, setIsVideoActive] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [mood, setMood] = useState(null);
  const [error, setError] = useState(null);
  const [advice, setAdvice] = useState(null); // free public API data
  const [status, setStatus] = useState('Idle'); // human‑readable progress
  const [lastUpdate, setLastUpdate] = useState(null); // timestamp of last successful scan

  // Load models once
  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = '/models';
      try {
        setStatus('Loading Face Scan models…');
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
        ]);
        setInitializing(false);
        setStatus('Models ready. Start Face Scan.');
      } catch (err) {
        console.error('Failed to load models', err);
        setError(`Failed to load AI models: ${err.message || err}`);
        setInitializing(false);
        setStatus('Error loading models');
      }
    };
    loadModels();
  }, []);

  // Whenever mood changes, call a free public API for playful advice
  useEffect(() => {
    if (!mood) {
      setAdvice(null);
      return;
    }

    const fetchAdvice = async () => {
      try {
        const res = await fetch('https://api.quotable.io/random?tags=wisdom', {
          cache: 'no-store',
        });
        const data = await res.json();
        setAdvice(data?.content || null);
      } catch (e) {
        console.warn('Failed to fetch advice', e);
        setAdvice(null);
      }
    };

    fetchAdvice();
  }, [mood]);

  const createDetectorOptions = () =>
    new faceapi.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: 0.4 });

  const startVideo = () => {
    setImagePreview(null);
    setIsVideoActive(true);
    setStatus('Requesting camera for live Face Scan…');
    navigator.mediaDevices
      .getUserMedia({ video: { width: 640 } })
      .then((stream) => {
        const video = videoRef.current;
        if (!video) return;
        video.srcObject = stream;
        video.play();
        setStatus('Camera ready. Scanning for faces…');
      })
      .catch((err) => {
        console.error('Camera access denied', err);
        setError('Camera access denied or not available.');
        setIsVideoActive(false);
        setStatus('Camera error');
      });
  };

  const stopVideo = () => {
    setIsVideoActive(false);
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setStatus('Face Scan stopped');
  };

  const runScanLoop = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!video || !canvas) return;

    faceapi.matchDimensions(canvas, { width: video.width, height: video.height });

    const scan = async () => {
      if (!video || video.paused || video.ended || !isVideoActive) return;

      try {
        const displaySize = { width: video.width, height: video.height };
        const detections = await faceapi
          .detectAllFaces(video, createDetectorOptions())
          .withFaceLandmarks()
          .withFaceExpressions();

        const resizedDetections = faceapi.resizeResults(detections, displaySize);

        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        faceapi.draw.drawDetections(canvas, resizedDetections);
        faceapi.draw.drawFaceExpressions(canvas, resizedDetections);

        if (detections.length > 0) {
          const expressions = detections[0].expressions;
          const sorted = Object.entries(expressions).sort((a, b) => b[1] - a[1]);
          setMood(sorted[0][0]);
          setStatus('Face found • updating mood…');
        } else {
          setMood(null);
          setStatus('Scanning… no face detected yet');
        }

        setLastUpdate(new Date().toLocaleTimeString());
      } catch (scanError) {
        console.error('Scan error', scanError);
        setError(`Scan error: ${scanError.message || scanError}`);
        setStatus('Scan error');
      }

      requestAnimationFrame(scan);
    };

    scan();
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    stopVideo();
    const url = URL.createObjectURL(file);
    setImagePreview(url);
    setStatus('Processing uploaded image with Face Scan…');

    const img = new Image();
    img.src = url;
    img.onload = async () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      try {
        const maxWidth = 480;
        const scale = Math.min(maxWidth / img.width, 1);
        const width = img.width * scale;
        const height = img.height * scale;

        canvas.width = width;
        canvas.height = height;

        const detections = await faceapi
          .detectAllFaces(img, createDetectorOptions())
          .withFaceLandmarks()
          .withFaceExpressions();

        const resizedDetections = faceapi.resizeResults(detections, { width, height });

        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, width, height);
        faceapi.draw.drawDetections(canvas, resizedDetections);
        faceapi.draw.drawFaceExpressions(canvas, resizedDetections);

        if (detections.length > 0) {
          const expressions = detections[0].expressions;
          const sorted = Object.entries(expressions).sort((a, b) => b[1] - a[1]);
          setMood(sorted[0][0]);
          setStatus('Face found in image • mood detected');
        } else {
          setMood(null);
          setStatus('No face detected in image');
        }

        setLastUpdate(new Date().toLocaleTimeString());
      } catch (imgError) {
        console.error('Image scan error', imgError);
        setError(`Image scan error: ${imgError.message || imgError}`);
        setStatus('Image scan error');
      }
    };
  };

  return (
    <div id="demo" className="space-y-4">
      {/* Top status bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <ControlButton
            active={isVideoActive}
            onClick={startVideo}
            icon={<Camera size={18} />}
            color="bg-emerald-400"
          >
            Start Face Scan
          </ControlButton>
          <ControlButton
            active={!isVideoActive && !!imagePreview}
            onClick={() => fileInputRef.current?.click()}
            icon={<ImageIcon size={18} />}
            color="bg-pink-400"
          >
            Upload for Face Scan
          </ControlButton>
          <button
            type="button"
            onClick={stopVideo}
            className="rounded-full border-2 border-slate-900 bg-amber-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] shadow-[3px_3px_0_#0f172a] hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#0f172a] transition"
          >
            Stop
          </button>
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleImageUpload}
          />
        </div>

        {/* Live status pill */}
        <div className="rounded-full border-2 border-slate-900 bg-amber-100 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.24em] shadow-[3px_3px_0_#0f172a] flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              initializing
                ? 'bg-yellow-500 animate-pulse'
                : error
                ? 'bg-red-500'
                : isVideoActive || imagePreview
                ? 'bg-emerald-500 animate-pulse'
                : 'bg-slate-500'
            }`}
          />
          <span>{status}</span>
          {lastUpdate && !error && (
            <span className="ml-2 text-[0.6rem] font-normal normal-case text-slate-700">
              Last update {lastUpdate}
            </span>
          )}
        </div>
      </div>

      {/* Main viewer */}
      <div className="relative mt-2 rounded-[1.1rem] border-2 border-slate-900 bg-amber-50 p-3 shadow-[4px_4px_0_#0f172a]">
        {initializing && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 rounded-[0.9rem] bg-slate-900/80 text-amber-100">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p className="text-xs font-semibold uppercase tracking-[0.18em]">Loading Face Scan models…</p>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 rounded-[0.9rem] bg-red-600 text-amber-50 p-4 text-center">
            <AlertCircle className="h-7 w-7" />
            <p className="text-sm font-semibold">{typeof error === 'string' ? error : 'Error running Face Scan'}</p>
            {typeof error !== 'string' && error?.message && (
              <p className="text-[0.65rem] font-mono opacity-80 mt-1">{error.message}</p>
            )}
            <button
              type="button"
              onClick={() => setError(null)}
              className="rounded-full border-2 border-slate-900 bg-amber-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 shadow-[3px_3px_0_#0f172a]"
            >
              Dismiss error
            </button>
          </div>
        )}

        <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-[0.9rem] border-2 border-dashed border-slate-400 bg-amber-100">
          {isVideoActive ? (
            <div className="relative overflow-hidden rounded-[0.9rem] border-2 border-slate-900 bg-black">
              <video
                ref={videoRef}
                autoPlay
                muted
                width={640}
                height={480}
                onPlay={runScanLoop}
                className="block max-h-[360px] w-auto"
              />
              <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" />
            </div>
          ) : imagePreview ? (
            <div className="relative overflow-hidden rounded-[0.9rem] border-2 border-slate-900 bg-black">
              <img
                src={imagePreview}
                alt="Preview"
                className="block max-h-[360px] w-auto object-contain"
              />
              <canvas ref={canvasRef} className="pointer-events-none absolute inset-0" />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-3 text-slate-500">
              <ScanFacePlaceholder />
              <p className="text-xs font-semibold uppercase tracking-[0.18em]">
                Use Face Scan by VKS Studios to start
              </p>
            </div>
          )}
        </div>

        {/* Mood + advice row */}
        <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-stretch">
          <div className="flex-1 rounded-[0.9rem] border-2 border-slate-900 bg-lime-300 px-4 py-3 shadow-[3px_3px_0_#0f172a] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-900 bg-slate-900 text-lime-300"
              >
                <Sparkles className="h-4 w-4" />
              </motion.div>
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em]">Detected mood</p>
                <p className="text-sm font-black uppercase tracking-[0.24em]">
                  {mood ? mood : 'Waiting for face…'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 rounded-[0.9rem] border-2 border-slate-900 bg-sky-200 px-4 py-3 shadow-[3px_3px_0_#0f172a] text-xs leading-relaxed">
            <p className="mb-1 font-semibold uppercase tracking-[0.18em]">Companion API (reliable)</p>
            {advice ? (
              <p>“{advice}”</p>
            ) : (
              <p className="text-slate-700">
                After Face Scan detects a mood we call the
                <span className="font-semibold"> Quotable</span> public API to show a short, reliable quote.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const ControlButton = ({ active, onClick, icon, color, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`inline-flex items-center gap-2 rounded-full border-2 border-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] shadow-[3px_3px_0_#0f172a] transition focus:outline-none focus:ring-2 focus:ring-slate-900/40 ${
      active ? `${color}` : 'bg-amber-100 hover:-translate-y-[1px] hover:shadow-[4px_4px_0_#0f172a]'
    }`}
  >
    {icon}
    <span>{children}</span>
  </button>
);

const ScanFacePlaceholder = () => (
  <svg
    width="80"
    height="80"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <rect x="7" y="7" width="10" height="10" rx="1" />
    <path d="M9 12h1" />
    <path d="M14 12h1" />
    <path d="M10 16c.5.5 2 .5 2.5 0" />
  </svg>
);

export default FaceDetector;
