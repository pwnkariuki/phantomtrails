import { useState } from "react";
import { Copy, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Save, Shield, Globe, Mail, Phone, ImageIcon } from "lucide-react";
import ImageUpload from "./ImageUpload";

const AdminSettings = () => {
  const [isSaving, setIsSaving] = useState(false);
  const [mfaSecret, setMfaSecret] = useState("");
  const [mfaOtpauth, setMfaOtpauth] = useState("");
  const [mfaLoading, setMfaLoading] = useState(false);

  const generateMfa = async () => {
    setMfaLoading(true);
    try {
      const response = await fetch("/api/auth/totp/setup", { credentials: "include" });
      if (!response.ok) throw new Error("Failed");
      const data = await response.json();
      setMfaSecret(data.secret || "");
      setMfaOtpauth(data.otpauth || "");
    } catch {
      // ignore
    } finally {
      setMfaLoading(false);
    }
  };
  const [heroImages, setHeroImages] = useState<string[]>([
    "https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?q=80&w=2070",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070"
  ]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast.success("Settings saved successfully");
    }, 1500);
  };

  return (
    <div className="max-w-4xl space-y-12 pb-20">
      <div>
        <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-tight">Site Settings</h1>
        <p className="text-slate-400">Configure your website&apos;s global parameters and branding.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-12">
        {/* Hero Backgrounds Management */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <ImageIcon className="h-5 w-5 text-[#2DD4BF]" />
            <h2 className="text-lg font-display font-bold text-white uppercase tracking-wider">Hero Backgrounds</h2>
          </div>
          
          <div className="space-y-4">
            <Label className="text-slate-400 text-xs uppercase tracking-widest font-bold">Hero Slideshow Images</Label>
            <ImageUpload 
              multiple 
              value={heroImages} 
              onChange={(val) => setHeroImages(val as string[])} 
            />
            <p className="text-[11px] text-slate-500 italic">
              * These images appear in the main hero slideshow. High resolution landscape images recommended.
            </p>
          </div>
        </section>

        {/* General Settings */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <Globe className="h-5 w-5 text-[#2DD4BF]" />
            <h2 className="text-lg font-display font-bold text-white uppercase tracking-wider">General</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <Label className="text-slate-400 text-xs uppercase tracking-widest font-bold">Site Name</Label>
              <Input defaultValue="Phantom Trails" className="bg-white/5 border-white/10 text-slate-200 h-12 focus:border-[#2DD4BF]/30 rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label className="text-slate-400 text-xs uppercase tracking-widest font-bold">Base URL</Label>
              <Input defaultValue="https://phantomtrails.com" className="bg-white/5 border-white/10 text-slate-200 h-12 focus:border-[#2DD4BF]/30 rounded-xl" />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-slate-400 text-xs uppercase tracking-widest font-bold">Meta Description</Label>
            <Textarea 
              defaultValue="Curated expeditions through Kenya's secret corridors. Where luxury meets the raw, untamed heartbeat of the wild." 
              className="bg-white/5 border-white/10 text-slate-200 min-h-[100px] focus:border-[#2DD4BF]/30 rounded-xl"
            />
          </div>
        </section>

        {/* Contact Information */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <Mail className="h-5 w-5 text-[#F59E0B]" />
            <h2 className="text-lg font-display font-bold text-white uppercase tracking-wider">Contact & Support</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <Label className="text-slate-400 text-xs uppercase tracking-widest font-bold">Inquiry Email</Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600" />
                <Input defaultValue="trails@phantom.co.ke" className="pl-11 bg-white/5 border-white/10 text-slate-200 h-12 rounded-xl" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-slate-400 text-xs uppercase tracking-widest font-bold">M-PESA Till Number</Label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600" />
                <Input defaultValue="554433" className="pl-11 bg-white/5 border-white/10 text-slate-200 h-12 rounded-xl" />
              </div>
            </div>
          </div>
        </section>

        {/* Security & Features */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <Shield className="h-5 w-5 text-purple-400" />
            <h2 className="text-lg font-display font-bold text-white uppercase tracking-wider">Features</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
              <div>
                <div className="text-sm font-bold text-white">Maintenance Mode</div>
                <div className="text-xs text-slate-500">Temporarily disable the public site for updates.</div>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
              <div>
                <div className="text-sm font-bold text-white">Cookie Consent</div>
                <div className="text-xs text-slate-500">Show the cookie acceptance banner to visitors.</div>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
              <div>
                <div className="text-sm font-bold text-white">Newsletter Signup</div>
                <div className="text-xs text-slate-500">Enable footer newsletter subscription form.</div>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </section>

        {/* MFA Setup */}
        <section className="space-y-6">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <ShieldCheck className="h-5 w-5 text-purple-400" />
            <h2 className="text-lg font-display font-bold text-white uppercase tracking-wider">Two-Factor Authentication</h2>
          </div>
          <p className="text-slate-400 text-sm">
            Generate a new TOTP secret, add it to your authenticator app, then set <code className="text-[#2DD4BF]">ADMIN_TOTP_SECRET</code> to the generated value and restart the backend to enforce MFA.
          </p>
          <Button type="button" onClick={generateMfa} disabled={mfaLoading} className="bg-white/5 border border-white/10 text-white hover:bg-white/10">
            {mfaLoading ? "Generating..." : "Generate MFA secret"}
          </Button>
          {mfaSecret && (
            <div className="space-y-4 p-6 bg-white/5 border border-white/10 rounded-2xl">
              <div className="flex items-center gap-3">
                <code className="text-[#2DD4BF] text-sm break-all">{mfaSecret}</code>
                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(mfaSecret)}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10"
                  aria-label="Copy secret"
                >
                  <Copy className="h-4 w-4 text-slate-300" />
                </button>
              </div>
              {mfaOtpauth && (
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(mfaOtpauth)}`}
                  alt="TOTP QR code"
                  className="rounded-lg bg-white p-2"
                />
              )}
              <p className="text-xs text-slate-500 italic">
                Set ADMIN_TOTP_SECRET={mfaSecret} in your backend environment, then restart. Keep this secret safe; it is shown only once.
              </p>
            </div>
          )}
        </section>

        <div className="pt-8 flex justify-end sticky bottom-8 z-20">
          <Button 
            disabled={isSaving}
            className="bg-gradient-to-r from-[#2DD4BF] to-[#0ea5e9] text-[#05070A] hover:opacity-90 font-bold uppercase tracking-widest text-[11px] h-12 px-12 rounded-full gap-2 transition-all shadow-2xl shadow-[#2DD4BF]/40 border-none active:scale-95"
          >
            {isSaving ? (
              <>Saving...</>
            ) : (
              <>
                <Save className="h-4 w-4" /> Save Configuration
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;