import { useState, useRef, useEffect } from "react";
import { Camera, Upload, RotateCcw, Loader2, Check, AlertCircle, X, Mic, MicOff, Volume2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/use-toast";
import { AudioRecorder } from "@/utils/audioRecorder";

const CropDetection = () => {
  const { t, i18n } = useTranslation();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Voice assistant state
  const [isListening, setIsListening] = useState(false);
  const [isProcessingVoice, setIsProcessingVoice] = useState(false);
  const [voiceMessages, setVoiceMessages] = useState<Array<{ role: string; content: string }>>([]);
  const [audioRecorder, setAudioRecorder] = useState<AudioRecorder | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl) {
        setSelectedImage(dataUrl);
        setResult(null);
        toast({ title: t('cropDetection.upload'), description: "Image uploaded successfully" });
      }
    };
    reader.readAsDataURL(file);
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const openCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      setStream(mediaStream);
      setIsCameraOpen(true);
    } catch (error) {
      toast({
        title: "Camera Error",
        description: "Could not access camera. Please check permissions.",
        variant: "destructive"
      });
    }
  };

  // Attach stream to video element whenever both are ready
  useEffect(() => {
    if (isCameraOpen && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
      videoRef.current.play().catch(() => {});
    }
  }, [isCameraOpen, stream]);

  const closeCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setIsCameraOpen(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = canvas.toDataURL('image/jpeg', 0.85);
        // Stop camera stream before setting image
        if (stream) {
          stream.getTracks().forEach(track => track.stop());
          setStream(null);
        }
        setIsCameraOpen(false);
        setSelectedImage(imageData);
        setResult(null);
        toast({ title: "Photo Captured", description: "Ready for analysis" });
      }
    }
  };

  const recapturePhoto = () => {
    setSelectedImage(null);
    setResult(null);
    openCamera();
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;
    setIsAnalyzing(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/crop-detection`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`
        },
        body: JSON.stringify({ image: selectedImage, language: i18n.language }),
      });
      
      const data = await response.json();
      
      // Handle invalid crop image error - show error message
      if (!response.ok) {
        if (data.error === 'INVALID_CROP_IMAGE') {
          setResult(null);
          toast({ 
            title: "Invalid Image", 
            description: data.message || "Please upload an image of a crop plant", 
            variant: "destructive" 
          });
          return;
        }
        // Show error for other failures
        toast({ title: "Error", description: data.message || 'Analysis failed', variant: "destructive" });
        return;
      }
      
      // Successfully analyzed - only show success if we have valid results
      if (data && data.isValidCrop !== false) {
        setResult(data);
        toast({ title: t('cropDetection.analysisComplete') || "Analysis Complete", description: t('cropDetection.resultsReady') || "Results are ready" });
      }
    } catch (error: any) {
      // Only show error toast for unexpected errors
      console.error('Crop detection error:', error);
      toast({ title: "Error", description: "Failed to analyze image. Please try again.", variant: "destructive" });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetDetection = () => {
    setSelectedImage(null);
    setResult(null);
    setIsAnalyzing(false);
    closeCamera();
  };

  // Voice assistant functions
  const startListening = async () => {
    try {
      const recorder = new AudioRecorder();
      await recorder.start();
      setAudioRecorder(recorder);
      setIsListening(true);
      toast({ title: "Listening", description: "Speak your question about crops..." });
    } catch (error) {
      toast({ 
        title: "Microphone Error", 
        description: "Could not access microphone", 
        variant: "destructive" 
      });
    }
  };

  const stopListening = async () => {
    if (!audioRecorder) return;
    
    setIsListening(false);
    setIsProcessingVoice(true);
    
    try {
      const audioData = await audioRecorder.stop();
      
      // Transcribe audio
      const transcribeResponse = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/voice-to-text`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ audio: audioData }),
        }
      );
      
      if (!transcribeResponse.ok) throw new Error('Transcription failed');
      const { text } = await transcribeResponse.json();
      
      // Add user message
      const userMessage = { role: 'user', content: text };
      setVoiceMessages(prev => [...prev, userMessage]);
      
      // Get AI response
      const systemPrompt = result 
        ? `You are a helpful agricultural assistant. The user has analyzed a crop image with these results: ${JSON.stringify(result)}. Answer their questions about crops, diseases, and farming in ${i18n.language === 'hi' ? 'Hindi' : i18n.language === 'te' ? 'Telugu' : 'English'}. Keep responses concise and helpful.`
        : `You are a helpful agricultural assistant. Answer questions about crops, diseases, and farming practices in ${i18n.language === 'hi' ? 'Hindi' : i18n.language === 'te' ? 'Telugu' : 'English'}. Keep responses concise and helpful.`;
      
      const aiResponse = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-chat`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: [
              { role: 'system', content: systemPrompt },
              ...voiceMessages,
              userMessage
            ],
            language: i18n.language,
          }),
        }
      );
      
      if (!aiResponse.ok) throw new Error('AI response failed');
      
      let assistantResponse = '';
      const reader = aiResponse.body?.getReader();
      const decoder = new TextDecoder();
      
      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          const chunk = decoder.decode(value);
          const lines = chunk.split('\n');
          
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6);
              if (data === '[DONE]') continue;
              
              try {
                const parsed = JSON.parse(data);
                const content = parsed.choices?.[0]?.delta?.content;
                if (content) {
                  assistantResponse += content;
                }
              } catch (e) {
                // Skip invalid JSON
              }
            }
          }
        }
      }
      
      setVoiceMessages(prev => [...prev, { role: 'assistant', content: assistantResponse }]);
      
      // Speak response
      const utterance = new SpeechSynthesisUtterance(assistantResponse);
      utterance.lang = i18n.language === 'hi' ? 'hi-IN' : i18n.language === 'te' ? 'te-IN' : 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
      
      toast({ title: "Response Ready", description: "AI has answered your question" });
      
    } catch (error: any) {
      toast({ 
        title: "Error", 
        description: error.message, 
        variant: "destructive" 
      });
    } finally {
      setIsProcessingVoice(false);
      setAudioRecorder(null);
    }
  };

  // Cleanup camera stream on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  useEffect(() => {
    return () => {
      if (audioRecorder) {
        audioRecorder.stop();
      }
    };
  }, [audioRecorder]);

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="font-heading text-4xl font-bold mb-4">{t('cropDetection.title')}</h1>
          <p className="text-lg text-muted-foreground">{t('cropDetection.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-6">
            <h2 className="font-heading text-2xl font-semibold mb-4">{t('cropDetectionPage.uploadTitle')}</h2>
            
            {isCameraOpen ? (
              <div className="space-y-4">
                <div className="relative rounded-lg overflow-hidden bg-black">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full"
                  />
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-4 right-4 z-10"
                    onClick={closeCamera}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button onClick={capturePhoto} className="flex-1" size="lg">
                    <Camera className="mr-2 h-5 w-5" />
                    {t('cropDetectionPage.capturePhoto')}
                  </Button>
                </div>
                <canvas ref={canvasRef} className="hidden" />
              </div>
            ) : !selectedImage ? (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center hover:border-primary/60 transition-colors">
                  <Camera className="h-16 w-16 text-primary mx-auto mb-4" />
                  <p className="text-muted-foreground mb-6">
                    {t('cropDetectionPage.uploadDesc')}
                  </p>
                  <div className="flex gap-3 justify-center flex-wrap">
                    <Button onClick={openCamera} variant="default" size="lg">
                      <Camera className="mr-2 h-5 w-5" />
                      {t('cropDetectionPage.openCamera')}
                    </Button>
                    
                    <Button variant="outline" size="lg" onClick={triggerFileInput}>
                      <Upload className="mr-2 h-5 w-5" />
                      {t('cropDetectionPage.uploadImage')}
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">
                    {t('cropDetectionPage.supportedFormats')}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="relative rounded-lg overflow-hidden">
                  <img src={selectedImage} alt="Selected crop" className="w-full rounded-lg" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button onClick={analyzeImage} disabled={isAnalyzing} className="col-span-2">
                    {isAnalyzing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isAnalyzing ? t('cropDetection.analyzing') : t('cropDetection.analyze')}
                  </Button>
                  <Button onClick={recapturePhoto} variant="outline" size="sm">
                    <Camera className="mr-2 h-4 w-4" />
                    Recapture
                  </Button>
                  <Button onClick={resetDetection} variant="outline" size="sm">
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Reset
                  </Button>
                </div>
              </div>
            )}
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-2xl font-semibold">{t('cropDetectionPage.analysisResults')}</h2>
              
              {/* Voice Assistant Button */}
              <Button
                size="icon"
                variant={isListening ? "default" : "outline"}
                onClick={isListening ? stopListening : startListening}
                disabled={isProcessingVoice}
                className="relative"
              >
                {isProcessingVoice ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : isListening ? (
                  <>
                    <MicOff className="h-5 w-5" />
                    <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full animate-pulse" />
                  </>
                ) : (
                  <Mic className="h-5 w-5" />
                )}
              </Button>
            </div>

            {/* Voice Messages */}
            {voiceMessages.length > 0 && (
              <div className="mb-4 max-h-40 overflow-y-auto space-y-2 p-3 bg-secondary/30 rounded-lg">
                {voiceMessages.slice(-4).map((msg, idx) => (
                  <div
                    key={idx}
                    className={`text-sm ${
                      msg.role === 'user' 
                        ? 'text-right text-primary font-medium' 
                        : 'text-left'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {msg.role === 'assistant' && <Volume2 className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                      <span>{msg.content}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {result ? (
              <div className="space-y-6 animate-fade-in">
                <div className="p-4 bg-secondary/50 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{t('cropDetection.disease')}:</span>
                    <Badge variant={result.disease === "Healthy" ? "default" : "destructive"} className="text-sm">
                      {result.disease}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{t('cropDetection.confidence')}:</span>
                    <span className="font-semibold">{result.confidence}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{t('cropDetection.severity')}:</span>
                    <Badge variant="outline">{result.severity}</Badge>
                  </div>
                </div>

                {result.preventiveMeasures && result.preventiveMeasures.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <AlertCircle className="h-5 w-5 text-primary" />
                      {t('cropDetection.preventive')}
                    </h3>
                    <ul className="space-y-2">
                      {result.preventiveMeasures.map((measure: string, i: number) => (
                        <li key={i} className="flex gap-2 text-sm">
                          <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{measure}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.treatments && result.treatments.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Check className="h-5 w-5 text-primary" />
                      {t('cropDetection.treatments')}
                    </h3>
                    <ul className="space-y-2">
                      {result.treatments.map((treatment: string, i: number) => (
                        <li key={i} className="flex gap-2 text-sm">
                          <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{treatment}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <Camera className="h-16 w-16 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">{t('cropDetection.noResult')}</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CropDetection;