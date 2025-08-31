import { useState } from "react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, FileMusic, X, CheckCircle } from "lucide-react";

interface ObjectUploaderProps {
  maxNumberOfFiles?: number;
  maxFileSize?: number;
  onGetUploadParameters: () => Promise<{
    method: "PUT";
    url: string;
  }>;
  onComplete?: (result: { successful: Array<{ uploadURL: string; name: string }> }) => void;
  buttonClassName?: string;
  children: ReactNode;
  acceptedFileTypes?: string[];
}

/**
 * A simple file upload component for music files
 */
export function ObjectUploader({
  maxNumberOfFiles = 10,
  maxFileSize = 52428800, // 50MB default
  onGetUploadParameters,
  onComplete,
  buttonClassName,
  children,
  acceptedFileTypes = [".mp3", ".wav", ".flac", ".m4a", ".aac"],
}: ObjectUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string; uploadURL: string }>>([]);
  const [dragActive, setDragActive] = useState(false);

  const handleFiles = async (files: FileList) => {
    if (files.length === 0) return;
    
    setIsUploading(true);
    const successful: Array<{ uploadURL: string; name: string }> = [];
    
    try {
      for (let i = 0; i < Math.min(files.length, maxNumberOfFiles); i++) {
        const file = files[i];
        
        // Check file size
        if (file.size > maxFileSize) {
          console.warn(`File ${file.name} exceeds size limit`);
          continue;
        }
        
        // Get upload URL
        const { url } = await onGetUploadParameters();
        
        // Upload file
        const response = await fetch(url, {
          method: "PUT",
          body: file,
          headers: {
            "Content-Type": file.type || "application/octet-stream",
          },
        });
        
        if (response.ok) {
          successful.push({ uploadURL: url, name: file.name });
        }
      }
      
      setUploadedFiles(prev => [...prev, ...successful]);
      onComplete?.({ successful });
      
    } catch (error) {
      console.error("Upload error:", error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFiles(e.target.files);
    }
  };

  return (
    <div className="space-y-4">
      <Card 
        className={`border-2 border-dashed transition-colors ${
          dragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <Upload className="w-10 h-10 text-muted-foreground" />
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-2">Upload Your Music Collection</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Drag and drop music files here, or click to browse
              </p>
              
              <Button 
                onClick={() => document.getElementById('file-input')?.click()}
                disabled={isUploading}
                className={buttonClassName}
              >
                {isUploading ? "Uploading..." : children}
              </Button>
              
              <input
                id="file-input"
                type="file"
                multiple
                accept={acceptedFileTypes.join(",")}
                onChange={handleFileInput}
                className="hidden"
              />
            </div>
            
            <div className="text-xs text-muted-foreground">
              Accepted formats: {acceptedFileTypes.join(", ")} • Max {maxNumberOfFiles} files • Up to {Math.round(maxFileSize / 1024 / 1024)}MB each
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <h4 className="font-semibold mb-3 flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              Uploaded Files ({uploadedFiles.length})
            </h4>
            <div className="space-y-2">
              {uploadedFiles.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                  <div className="flex items-center space-x-2">
                    <FileMusic className="w-4 h-4 text-primary" />
                    <span className="text-sm">{file.name}</span>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setUploadedFiles(prev => prev.filter((_, i) => i !== index))}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}