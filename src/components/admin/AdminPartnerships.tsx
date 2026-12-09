import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Trash2,
  Link as LinkIcon,
  Loader2,
  Briefcase,
} from "lucide-react";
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
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

// API base path
const API_BASE = "/api";

const AdminPartnerships = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [partnerName, setPartnerName] = useState("");
  const [partnerLogo, setPartnerLogo] = useState("");
  const [partnerWebsite, setPartnerWebsite] = useState("");

  // Fetch partners from API
  useEffect(() => {
    fetchPartners();
  }, []);

  const fetchPartners = async () => {
    try {
      const response = await fetch("/api/partners");
      if (response.ok) {
        const data = await response.json();
        setPartners(data);
      }
    } catch (error) {
      console.error("Failed to fetch partners:", error);
    }
  };

  const handleDelete = async (name: string) => {
    // Find the partner ID and delete
    const partner = partners.find((p) => p.name === name);
    if (partner) {
      const response = await fetch(`/api/partners/${partner.id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        toast.success(`Removed partner: ${name}`);
        fetchPartners();
      } else {
        toast.error("Failed to remove partner");
      }
    } else {
      toast.error("Partner not found");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const partnerData = {
      name: partnerName,
      logo: partnerLogo,
      website: partnerWebsite,
    };

    const response = await fetch("/api/partners", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(partnerData),
    });

    if (response.ok) {
      const newPartner = await response.json();
      setPartners((current) => [newPartner, ...current]);
      setIsSubmitting(false);
      setIsOpen(false);
      setPartnerName("");
      setPartnerLogo("");
      setPartnerWebsite("");
      toast.success("New partner added!", {
        description: "The brand logo will appear in the partnership marquee.",
      });
    } else {
      const error = await response.json();
      toast.error("Failed to add partner", {
        description: error.error || "Unknown error",
      });
      setIsSubmitting(false);
    }
  };

  const filteredPartners = partners.filter(
    (p) => p.name.toLowerCase().includes(partnerName.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-tight">Partnerships</h1>
          <p className="text-slate-400">Manage brand logos and collaborations for the marquee.</p>
        </div>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="bg-gradient-to-r from-[#2DD4BF] to-[#0ea5e9] text-[#05070A] hover:opacity-90 font-bold uppercase tracking-widest text-[10px] rounded-full px-8 h-10 gap-2 shadow-[0_0_20px_rgba(45,212,191,0.2)] border-none transition-all duration-300">
                <Plus className="h-4 w-4" /> Add Partner
              </Button>
            </motion.div>
          </DialogTrigger>
          <DialogContent className="bg-[#0A0F1A] border-white/10 text-slate-200 sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle className="text-2xl font-display uppercase tracking-tight text-white flex items-center gap-2">
                  <Briefcase className="h-6 w-6 text-[#2DD4BF]" /> New Partnership
                </DialogTitle>
                <DialogDescription className="text-slate-400">
                  Register a new brand collaboration for the website.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-6">
                <div className="grid gap-2">
                  <Label htmlFor="partnerName" className="text-slate-300 uppercase tracking-widest text-[10px] font-bold">Partner Name</Label>
                  <Input
                    id="partnerName"
                    placeholder="e.g. Nomad Kenya"
                    className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 focus:border-[#2DD4BF]/30 rounded-xl"
                    value={partnerName}
                    onChange={(e) => setPartnerName(e.target.value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="partnerLogo" className="text-slate-300 uppercase tracking-widest text-[10px] font-bold">Logo Initials</Label>
                    <Input
                      id="partnerLogo"
                      placeholder="NK"
                      maxLength={2}
                      className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 focus:border-[#2DD4BF]/30 rounded-xl"
                      value={partnerLogo}
                      onChange={(e) => setPartnerLogo(e.target.value)}
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="partnerWebsite" className="text-slate-300 uppercase tracking-widest text-[10px] font-bold">Website URL</Label>
                    <Input
                      id="partnerWebsite"
                      placeholder="https://..."
                      className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 focus:border-[#2DD4BF]/30 rounded-xl"
                      value={partnerWebsite}
                      onChange={(e) => setPartnerWebsite(e.target.value)}
                    />
                  </div>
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
                  className="bg-gradient-to-r from-[#2DD4BF] to-[#0ea5e9] text-[#05070A] hover:opacity-90 font-bold uppercase tracking-widest text-[10px] rounded-full px-8 h-10"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Adding...
                    </>
                  ) : (
                    "Add Partner"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPartners.map((partner) => (
          <motion.div
            key={partner.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#0A0F1A] border border-white/5 p-8 rounded-2xl flex flex-col items-center text-center text-center group hover:border-[#2DD4BF]/20 transition-all shadow-xl"
          >
            <div className={`h-20 w-20 rounded-full ${partner.logo ? 'bg-white/5' : 'bg-blue-500/10'} flex items-center justify-center text-2xl font-display font-black mb-4 group-hover:scale-110 transition-transform shadow-2xl relative overflow-hidden`}>
              {partner.logo ? (
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              ) : (
                <span className="text-white">{partner.logo}</span>
              )}
            </div>
            <h3 className="text-white font-bold mb-1">{partner.name}</h3>
            <p className="text-slate-500 text-xs mb-6 uppercase tracking-widest">Active Partner</p>

            <div className="flex items-center gap-2 w-full">
              <Button variant="outline" className="flex-1 bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white h-10 text-[10px] uppercase tracking-widest font-bold rounded-xl transition-all">
                <LinkIcon className="h-3.5 w-3.5 mr-2" /> Link
              </Button>
              <Button
                variant="outline"
                className="bg-red-500/5 border-red-500/10 text-red-500/60 hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/20 h-10 px-3 rounded-xl transition-all"
                onClick={() => handleDelete(partner.name)}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.02, borderColor: "rgba(45, 212, 191, 0.4)" }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(true)}
        className="border-2 border-dashed border-white/5 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 text-slate-500 hover:text-[#2DD4BF] hover:bg-[#2DD4BF]/5 transition-all min-h-[250px]"
      >
        <div className="h-16 w-16 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-[#2DD4BF]/30 group-hover:bg-[#2DD4BF]/10 transition-colors">
          <Plus className="h-8 w-8 transition-transform group-hover:rotate-90" />
        </div>
        <div className="text-center">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] mb-1">New Partnership</span>
          <span className="text-[10px] text-slate-600 uppercase tracking-widest">Add Brand Logo</span>
        </div>
      </motion.button>
    </div>
  );
};

// Define Partner type inline since we're not importing from backend
type Partner = {
  id: number;
  name: string;
  logo?: string;
  website?: string;
};

export default AdminPartnerships;