import { useState, useRef, useEffect } from "react";
import { Upload, X, Image as ImageIcon, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  value?: string | string[];
  onChange: (value: string | string[]) => void;
  multiple?: boolean;
  className?: string;
}

const ImageUpload = ({ value, onChange, multiple = false, className }: ImageUploadProps) => {
  const [previews, setPreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (value) {
      setPreviews(Array.isArray(value) ? value : [value]);
    } else {
      setPreviews([]);
    }
  }, [value]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newPreviews: string[] = [];
    const fileArray = Array.from(files);

    fileArray.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (multiple) {
          const updatedPreviews = [...previews, result];
          setPreviews(updatedPreviews);
          onChange(updatedPreviews);
        } else {
          setPreviews([result]);
          onChange(result);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    const updatedPreviews = previews.filter((_, i) => i !== index);
    setPreviews(updatedPreviews);
    onChange(multiple ? updatedPreviews : "");
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={cn("space-y-4", className)}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        multiple={multiple}
        accept="image/*"
        className="hidden"
      />

      {/* Dropzone / Trigger */}
      {(!value || (multiple && Array.isArray(value))) && (
        <motion.div
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={triggerFileInput}
          className={cn(
            "relative cursor-pointer group",
            "border-2 border-dashed border-white/10 rounded-2xl p-8 transition-all duration-300",
            "bg-white/5 hover:bg-white/[0.08] hover:border-[#2DD4BF]/30",
            multiple && previews.length > 0 ? "h-32 flex items-center justify-center" : "aspect-video flex flex-col items-center justify-center"
          )}
        >
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="h-12 w-12 rounded-full bg-[#2DD4BF]/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Upload className="h-6 w-6 text-[#2DD4BF]" />
            </div>
            {!multiple || previews.length === 0 ? (
              <>
                <div>
                  <p className="text-slate-200 font-medium">Click to upload or drag and drop</p>
                  <p className="text-slate-500 text-sm mt-1">PNG, JPG or WebP (MAX. 800x400px)</p>
                </div>
              </>
            ) : (
              <p className="text-slate-300 font-medium">Add more images</p>
            )}
          </div>
        </motion.div>
      )}

      {/* Previews Grid */}
      <AnimatePresence mode="popLayout">
        {previews.length > 0 && (
          <div className={cn(
            "grid gap-4",
            multiple ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4" : "grid-cols-1"
          )}>
            {previews.map((preview, index) => (
              <motion.div
                key={preview + index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={cn(
                  "relative group rounded-xl overflow-hidden border border-white/10 bg-white/5",
                  multiple ? "aspect-square" : "aspect-video"
                )}
              >
                <img
                  src={preview}
                  alt={`Preview ${index}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    onClick={() => removeImage(index)}
                    className="h-8 w-8 rounded-full shadow-lg"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md border border-white/10">
                  <span className="text-[10px] text-white font-medium uppercase tracking-widest">
                    {multiple ? `Image ${index + 1}` : "Cover Image"}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Empty State for Multiple when limit reached (optional, not implemented here) */}
    </div>
  );
};

export default ImageUpload;