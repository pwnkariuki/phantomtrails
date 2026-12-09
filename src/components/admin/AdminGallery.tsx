import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Search,
  Image as ImageIcon,
  Trash2,
  Maximize2,
  ExternalLink,
  Loader2
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import ImageUpload from "./ImageUpload";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

// API base path - will be proxied by Next.js
const API_BASE = "/api";

const INITIAL_GALLERY = [];

const AdminGallery = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [galleryImages, setGalleryImages] = useState<string[]>([]);

  const filteredGallery = INITIAL_GALLERY.filter(img =>
    img.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id: string) => {
    const response = await fetch(`/api/gallery/${id}`, { method: "DELETE" });
    if (response.ok) {
      setGalleryImages((current) => current.filter(img => img !== `${id}`));
      toast.success("Image deleted from gallery");
    } else {
      toast.error("Failed to delete image");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData();
    const title = (e.target as any).querySelector('input[name="gallery-title"]')?.value || "";

    // Add selected images
    const imageInputs = (e.target as any).querySelectorAll('input[name="gallery-images"]');
    const selectedImages: string[] = [];
    imageInputs.forEach((input: any) => {
      if (input.files && input.files[0]) {
        const file = input.files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
          selectedImages.push(reader.result as string);
          if (selectedImages.length === imageInputs.length) {
            uploadImages(selectedImages, title);
          }
        };
        reader.readAsDataURL(file);
      }
    });
    // If no new images but have existing, just submit
    if (imageInputs.length === 0 && galleryImages.length > 0) {
      uploadImages(galleryImages, title);
    } else if (imageInputs.length > 0) {
      // Wait for readers to complete
      setTimeout(() => uploadImages(galleryImages, title), 500);
    } else {
      uploadImages([], title);
    }
  };

  const uploadImages = async (images: string[], title: string) => {
    const response = await fetch("/api/gallery", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        urls: images
      }),
    });

    if (response.ok) {
      const created = await response.json();
      setIsSubmitting(false);
      setIsOpen(false);
      setGalleryImages([]);
      toast.success("Images added to gallery!", {
        description: ` ${created.length} images uploaded successfully.`,
      });
    } else {
      const error = await response.json();
      toast.error("Failed to upload images", { description: error.error || "Unknown error" });
      setIsSubmitting(false);
    }
  };

  const handleDeleteDirect = async (id: number) => {
    const response = await fetch(`/api/gallery/${id}`, { method: "DELETE" });
    if (response.ok) {
      setGalleryImages((current) => current.filter(img => {
        // Compare by parsing the id from data URL or just remove by index
        return true; // Will be refreshed
      }));
      toast.success("Image deleted from gallery");
      // Refresh the gallery list
      fetchGalleryImages();
    } else {
      toast.error("Failed to delete image");
    }
  };

  const fetchGalleryImages = async () => {
    const response = await fetch("/api/gallery");
    if (response.ok) {
      const images = await response.json();
      setGalleryImages(images.map((img: { url: string }) => img.url));
    }
  };

  // Initial load
  useEffect(() => {
    fetchGalleryImages();
  }, []);

  const handleDelete = (id: string) => {
    // Handle delete from table row
    fetch(`/api/gallery/${id}`, { method: "DELETE" })
      .then((response) => {
        if (response.ok) {
          toast.success("Image deleted from gallery");
          fetchGalleryImages();
        } else {
          toast.error("Failed to delete image");
        }
      })
      .catch(() => toast.error("Error deleting image"));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-tight">Visual Gallery</h1>
          <p className="text-slate-400">Manage your high-resolution cinematic collection.</p>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Button className="bg-gradient-to-r from-[#2DD4BF] to-purple-500 text-[#05070A] hover:opacity-90 font-bold uppercase tracking-widest text-[11px] rounded-full px-8 py-6 h-auto gap-2 shadow-[0_0_20px_rgba(168,85,247,0.3)] border-none">
                <Plus className="h-4 w-4" /> Upload Images
              </button>
            </motion.div>
          </DialogTrigger>
          <DialogContent className="bg-[#0A0F1A] border-white/10 text-slate-200 sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle className="text-2xl font-display uppercase tracking-tight text-white flex items-center gap-2">
                  <ImageIcon className="h-6 w-6 text-purple-500" /> Add to Gallery
                </DialogTitle>
                <DialogDescription className="text-slate-400">
                  Select one or more cinematic images to add to your collection.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-6">
                <div className="grid gap-2">
                  <Label htmlFor="gallery-title" className="text-slate-300 uppercase tracking-widest text-[10px] font-bold">Collection / Batch Title</Label>
                  <Input
                    id="gallery-title"
                    placeholder="e.g. Expeditions 2024"
                    className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 focus:border-[#2DD4BF]/30 rounded-xl"
                  />
                </div>
                <div className="grid gap-2">
                  <Label className="text-slate-300 uppercase tracking-widest text-[10px] font-bold mb-2">Select Images</Label>
                  <div className="grid gap-2">
                    <ImageUpload
                      multiple
                      value={galleryImages}
                      onChange={(val) => setGalleryImages(val as string[])}
                    />
                    <p className="text-[10px] text-slate-500 italic mt-1">* Images preview below. Backend will persist them.</p>
                  </div>
                </div>
              </div>
              <DialogFooter className="mt-6 gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-white"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting || galleryImages.length === 0}
                  className="bg-[#2DD4BF] text-[#05070A] hover:bg-[#2DD4BF]/90 font-bold uppercase tracking-widest text-[11px] rounded-full px-8"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    `Upload ${galleryImages.length} Images`
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-[#0A0F1A] border border-white/5 rounded-2xl p-6 shadow-2xl space-y-8">
        <div className="relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <Input
            placeholder="Search gallery..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-11 bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 focus:border-[#2DD4BF]/30 transition-all rounded-xl h-12"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredGallery.map((img) => (
            <motion.div
              key={img.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="group relative aspect-square rounded-2xl overflow-hidden border border-white/5 bg-white/5"
            >
              <img
                src={img.url}
                alt={img.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <p className="text-white font-medium text-xs truncate mb-3">{img.title}</p>
                <div className="flex items-center gap-2">
                  <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white">
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDelete(img.id)}
                    className="h-8 w-8 rounded-full bg-red-500/20 hover:bg-red-500/40 text-red-400 ml-auto"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredGallery.length === 0 && (
          <div className="py-20 text-center">
            <ImageIcon className="h-12 w-12 text-slate-700 mx-auto mb-4" />
            <h3 className="text-slate-400 font-medium">No visuals found matching your search.</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminGallery;