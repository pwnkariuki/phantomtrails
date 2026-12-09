import { useState, useEffect } from "react";
import { DESTINATIONS, type Destination } from "@/data/destinations";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Plus,
  Search,
  MoreVertical,
  Edit2,
  Trash2,
  MapPin,
  Loader2,
  Globe,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { motion } from "framer-motion";
import ImageUpload from "./ImageUpload";

// API base path
const API_BASE = "/api";

const AdminDestinations = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [featuredImage, setFeaturedImage] = useState("");

  // Fetch destinations from API
  const [destinations, setDestinations] = useState<Destination[]>([]);

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      const response = await fetch("/api/destinations");
      if (response.ok) {
        const data = await response.json();
        setDestinations(data);
        // Also update the local DESTINATIONS for backward compatibility
        // In a full implementation, would replace DESTINATIONS entirely
      }
    } catch (error) {
      console.error("Failed to fetch destinations:", error);
      // Fall back to local data
      setDestinations(DESTINATIONS);
    }
  };

  const handleDelete = async (id: number) => {
    const response = await fetch(`/api/destinations/${id}`, { method: "DELETE" });
    if (response.ok) {
      toast.success("Destination deleted");
      fetchDestinations();
    } else {
      toast.error("Failed to delete destination");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("title", (e.target as HTMLFormElement).querySelector<HTMLInputElement>('input[name="trailName"]')?.value || "");
    formData.append("category", (e.target as HTMLFormElement).querySelector<HTMLSelectElement>('select[name="category"]')?.value || "Wildlife");
    formData.append("size", (e.target as HTMLFormElement).querySelector<HTMLSelectElement>('select[name="size"]')?.value || "normal");
    formData.append("fact", (e.target as HTMLFormElement).querySelector<HTMLInputElement>('input[name="fact"]')?.value || "");

    const response = await fetch("/api/destinations", {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      toast.success("New trail spot added!");
      setIsSubmitting(false);
      setIsOpen(false);
      fetchDestinations();
    } else {
      const error = await response.json();
      toast.error("Failed to add destination", { description: error.error || "Unknown error" });
      setIsSubmitting(false);
    }
  };

  const filteredDestinations = destinations.filter(
    (dest) =>
      dest.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-tight">Destinations</h1>
          <p className="text-slate-400">Manage the hidden trails and spots across Kenya.</p>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#05070A] hover:opacity-90 font-bold uppercase tracking-widest text-[10px] rounded-full px-8 h-10 gap-2 shadow-[0_0_20px_rgba(245,158,11,0.2)] border-none transition-all duration-300">
                <Plus className="h-4 w-4" /> Add Destination
              </Button>
            </motion.div>
          </DialogTrigger>
          <DialogContent className="bg-[#0A0F1A] border-white/10 text-slate-200 sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle className="text-2xl font-display uppercase tracking-tight text-white flex items-center gap-2">
                  <Globe className="h-6 w-6 text-[#F59E0B]" /> Discover New Trail
                </DialogTitle>
                <DialogDescription className="text-slate-400">
                  Add a new hidden gem to the Phantom Trails database.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-6">
                <div className="grid gap-2">
                  <Label htmlFor="trailName" className="text-slate-300 uppercase tracking-widest text-[10px] font-bold">Trail Name</Label>
                  <Input
                    id="trailName"
                    placeholder="e.g. Aberdare Mist Valley"
                    className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 focus:border-[#2DD4BF]/30 rounded-xl"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="category" className="text-slate-300 uppercase tracking-widest text-[10px] font-bold">Category</Label>
                    <Select required>
                      <SelectTrigger className="bg-white/5 border-white/10 text-slate-200 rounded-xl">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#0A0F1A] border-white/10 text-slate-200">
                        <SelectItem value="hiking">Hiking</SelectItem>
                        <SelectItem value="expedition">Expedition</SelectItem>
                        <SelectItem value="summit">Summit</SelectItem>
                        <SelectItem value="forest">Forest Trail</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="size" className="text-slate-300 uppercase tracking-widest text-[10px] font-bold">Visual Size</Label>
                    <Select required>
                      <SelectTrigger className="bg-white/5 border-white/10 text-slate-200 rounded-xl">
                        <SelectValue placeholder="Grid size" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#0A0F1A] border-white/10 text-slate-200">
                        <SelectItem value="normal">Normal Card</SelectItem>
                        <SelectItem value="large">Large Highlight</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="fact" className="text-slate-300 uppercase tracking-widest text-[10px] font-bold">Location Fact / Snippet</Label>
                  <Input
                    id="fact"
                    placeholder="e.g. Home to the elusive bongo antelope"
                    className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 focus:border-[#2DD4BF]/30 rounded-xl"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label className="text-slate-300 uppercase tracking-widest text-[10px] font-bold mb-2">Featured Image</Label>
                  <ImageUpload
                    value={featuredImage}
                    onChange={(val) => setFeaturedImage(val as string)}
                  />
                  <p className="text-[10px] text-slate-500 italic mt-1">
                    * Image will be associated with the destination
                  </p>
                </div>
              </div>
              <DialogFooter className="mt-6 gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-white rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-[#05070A] hover:opacity-90 font-bold uppercase tracking-widest text-[10px] rounded-full px-8 h-10"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving Trail...
                    </>
                  ) : (
                    "Save Destination"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-[#0A0F1A] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/5">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input
              placeholder="Search destinations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11 bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 focus:border-[#2DD4BF]/30 transition-all rounded-xl h-12"
            />
          </div>
        </div>

        <Table>
          <TableHeader className="bg-white/[0.02]">
            <TableRow className="hover:bg-transparent border-white/5">
              <TableHead className="text-slate-500 uppercase tracking-widest text-[10px] font-bold py-6">Trail Name</TableHead>
              <TableHead className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">Category</TableHead>
              <TableHead className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">Location Fact</TableHead>
              <TableHead className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">Size</TableHead>
              <TableHead className="text-right text-slate-500 uppercase tracking-widest text-[10px] font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredDestinations.map((dest) => (
              <TableRow
                key={dest.id}
                className="hover:bg-white/[0.02] border-white/5 transition-colors group"
              >
                <TableCell className="py-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/10 shadow-[0_0_10px_rgba(45,212,191,0.1)]">
                      <img
                        src={dest.image}
                        alt={dest.title}
                        className="h-full w-full object-cover transition-transform group-hover:scale-125"
                      />
                    </div>
                    <div>
                      <div className="text-slate-200 font-medium">{dest.title}</div>
                      <div className="text-[11px] text-slate-500 flex items-center gap-1">
                        <MapPin className="h-2.5 w-2.5 text-[#F59E0B]" /> {dest.slug}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="px-3 py-1 rounded-full bg-white/5 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                    {dest.category}
                  </span>
                </TableCell>
                <TableCell className="text-slate-400 text-sm max-w-[200px] truncate">
                  {dest.fact}
                </TableCell>
                <TableCell>
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${dest.size === 'large' ? 'text-[#2DD4BF]' : 'text-slate-600'}`}>
                    {dest.size}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white transition-colors">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-[#0A0F1A] border-white/10 text-slate-300 shadow-2xl">
                      <DropdownMenuItem className="gap-2 focus:bg-white/5 cursor-pointer">
                        <Edit2 className="h-3.5 w-3.5 text-[#2DD4BF]" /> Edit Details
                      </DropdownMenuItem>
                      <div className="h-px bg-white/5 my-1" />
                      <DropdownMenuItem
                        className="gap-2 focus:bg-red-400/10 text-red-400 cursor-pointer"
                        onClick={() => handleDelete(dest.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete Trail
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default AdminDestinations;