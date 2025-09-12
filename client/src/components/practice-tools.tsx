import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { X, Play, Pause, SkipBack, SkipForward } from "lucide-react";

interface PracticeToolsProps {
  isVisible?: boolean;
  onClose?: () => void;
}

export default function PracticeTools({ isVisible = true, onClose }: PracticeToolsProps) {
  const [internalVisible, setInternalVisible] = useState(isVisible);
  const [isMetronomeActive, setIsMetronomeActive] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [bpm, setBpm] = useState([120]);

  // Sync external prop with internal state
  useEffect(() => {
    setInternalVisible(isVisible);
  }, [isVisible]);

  // Handle Escape key to close dialog
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    if (internalVisible) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [internalVisible]);

  const handleClose = () => {
    setInternalVisible(false);
    onClose?.();
  };

  if (!internalVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-auto">
      <Card className="w-80 shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Practice Tools</CardTitle>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={handleClose}
              aria-label="Close Practice Tools"
              data-testid="button-close-practice-tools"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Metronome */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-foreground">Metronome</span>
              <Button 
                size="icon"
                variant={isMetronomeActive ? "default" : "outline"}
                onClick={() => setIsMetronomeActive(!isMetronomeActive)}
                data-testid="button-toggle-metronome"
              >
                {isMetronomeActive ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
              </Button>
            </div>
            <div className="flex items-center space-x-3">
              <span className="text-2xl font-mono font-bold text-foreground min-w-[3ch]" data-testid="text-bpm">
                {bpm[0]}
              </span>
              <div className="flex-1">
                <Slider
                  value={bpm}
                  onValueChange={setBpm}
                  max={200}
                  min={60}
                  step={1}
                  className="w-full"
                  data-testid="slider-bpm"
                />
              </div>
              <span className="text-sm text-muted-foreground">BPM</span>
            </div>
          </div>
          
          {/* Audio Controls */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Backing Track</span>
              <Button variant="ghost" size="icon" data-testid="button-audio-menu">
                <Play className="w-4 h-4 text-primary" />
              </Button>
            </div>
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                size="icon"
                data-testid="button-audio-previous"
              >
                <SkipBack className="w-4 h-4" />
              </Button>
              <Button 
                size="icon"
                variant={isAudioPlaying ? "default" : "outline"}
                onClick={() => setIsAudioPlaying(!isAudioPlaying)}
                data-testid="button-toggle-audio"
              >
                {isAudioPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                data-testid="button-audio-next"
              >
                <SkipForward className="w-4 h-4" />
              </Button>
              <div className="flex-1 bg-muted rounded-full h-2 relative overflow-hidden">
                <div 
                  className="bg-primary h-full rounded-full transition-all duration-300" 
                  style={{ width: '35%' }}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
