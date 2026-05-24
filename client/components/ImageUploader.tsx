import { useState } from "react";
import { Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  onFilesChange?: (files: File[]) => void;
  label: string;
  maxFiles?: number;
}

interface UploadedImage {
  file: File;
  id: string;
  preview: string;
}

export default function ImageUploader({
  onFilesChange,
  label,
  maxFiles = 10,
}: ImageUploaderProps) {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFiles(droppedFiles);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    handleFiles(selectedFiles);
  };

  const handleFiles = (selectedFiles: File[]) => {
    let newImages = [...images];

    selectedFiles.forEach((file) => {
      if (newImages.length < maxFiles && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setImages((prev) => [
            ...prev,
            {
              file,
              id: Math.random().toString(36).substr(2, 9),
              preview: e.target?.result as string,
            },
          ]);
          onFilesChange?.([...newImages.map((img) => img.file), file]);
        };
        reader.readAsDataURL(file);
        newImages.push({
          file,
          id: Math.random().toString(36).substr(2, 9),
          preview: "",
        });
      }
    });
  };

  const removeImage = (id: string) => {
    const newImages = images.filter((img) => img.id !== id);
    setImages(newImages);
    onFilesChange?.(newImages.map((img) => img.file));
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-semibold text-gray-900">{label}</label>

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "relative border-2 border-dashed rounded-lg p-8 text-center transition-colors",
          isDragging
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 bg-gray-50 hover:border-gray-400"
        )}
      >
        <Upload className="mx-auto h-10 w-10 text-gray-400 mb-3" />
        <p className="text-sm font-medium text-gray-900 mb-1">
          Drag and drop images here
        </p>
        <p className="text-xs text-gray-600 mb-4">or</p>
        <label className="inline-block">
          <span className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 cursor-pointer transition-colors">
            Select Images
          </span>
          <input
            type="file"
            accept="image/jpeg,image/jpg,image/png"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
        </label>
        <p className="text-xs text-gray-500 mt-4">
          Supported formats: JPG, JPEG, PNG
        </p>
      </div>

      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {images.map((image) => (
            <div key={image.id} className="relative group">
              <img
                src={image.preview}
                alt={image.file.name}
                className="w-full h-32 object-cover rounded-lg border border-gray-200"
              />
              <button
                onClick={() => removeImage(image.id)}
                className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="h-4 w-4" />
              </button>
              <p className="text-xs text-gray-600 mt-1 truncate">
                {image.file.name}
              </p>
            </div>
          ))}
        </div>
      )}

      {images.length > 0 && (
        <p className="text-xs text-gray-600">
          {images.length} image{images.length !== 1 ? "s" : ""} selected
        </p>
      )}
    </div>
  );
}
