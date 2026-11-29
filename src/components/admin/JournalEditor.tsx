import { PostSection } from "@/data/posts";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Plus, 
  Type, 
  Image as ImageIcon, 
  Quote, 
  Trash2, 
  ChevronUp, 
  ChevronDown 
} from "lucide-react";
import ImageUpload from "./ImageUpload";
import { motion, AnimatePresence } from "framer-motion";

interface JournalEditorProps {
  sections: PostSection[];
  onChange: (sections: PostSection[]) => void;
}

const JournalEditor = ({ sections, onChange }: JournalEditorProps) => {
  const addSection = (type: 'text' | 'image' | 'quote') => {
    const newSection: PostSection = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: "",
      image: type === 'image' ? "" : undefined,
      caption: type === 'image' ? "" : undefined,
    };
    onChange([...sections, newSection]);
  };

  const updateSection = (id: string, updates: Partial<PostSection>) => {
    onChange(sections.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const removeSection = (id: string) => {
    onChange(sections.filter(s => s.id !== id));
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newSections = [...sections];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex >= 0 && targetIndex < sections.length) {
      [newSections[index], newSections[targetIndex]] = [newSections[targetIndex], newSections[index]];
      onChange(newSections);
    }
  };

  return (
    <div 
      className="flex flex-col bg-[#05070A]/40 border border-white/5 rounded-[2.5rem] overflow-y-auto max-h-[70vh] shadow-2xl backdrop-blur-sm
                 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.1)_transparent]
                 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent 
                 [&::-webkit-scrollbar-thumb]:bg-white/10 [&::-webkit-scrollbar-thumb]:rounded-full 
                 hover:[&::-webkit-scrollbar-thumb]:bg-[#2DD4BF]/30 transition-all"
    >
      {/* Sticky Header with Controls */}
      <div className="sticky top-0 z-30 bg-[#0A0F1A]/95 backdrop-blur-xl border-b border-white/5 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-[#2DD4BF] flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF] animate-pulse" />
            Journal Builder
          </h3>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1.5 font-medium">
            Architect your story block by block
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2.5">
          <Button 
            type="button"
            variant="outline" 
            size="sm"
            onClick={() => addSection('text')}
            className="bg-white/[0.03] border-white/10 hover:bg-[#2DD4BF]/10 hover:text-[#2DD4BF] hover:border-[#2DD4BF]/30 text-[10px] uppercase font-bold tracking-wider h-9 rounded-full px-5 transition-all duration-300"
          >
            <Type className="h-3.5 w-3.5 mr-2" /> Text
          </Button>
          <Button 
            type="button"
            variant="outline" 
            size="sm"
            onClick={() => addSection('image')}
            className="bg-white/[0.03] border-white/10 hover:bg-[#2DD4BF]/10 hover:text-[#2DD4BF] hover:border-[#2DD4BF]/30 text-[10px] uppercase font-bold tracking-wider h-9 rounded-full px-5 transition-all duration-300"
          >
            <ImageIcon className="h-3.5 w-3.5 mr-2" /> Image
          </Button>
          <Button 
            type="button"
            variant="outline" 
            size="sm"
            onClick={() => addSection('quote')}
            className="bg-white/[0.03] border-white/10 hover:bg-[#2DD4BF]/10 hover:text-[#2DD4BF] hover:border-[#2DD4BF]/30 text-[10px] uppercase font-bold tracking-wider h-9 rounded-full px-5 transition-all duration-300"
          >
            <Quote className="h-3.5 w-3.5 mr-2" /> Quote
          </Button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 sm:p-8 flex-1 bg-gradient-to-b from-transparent to-black/20">
        <div className="space-y-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {sections.map((section, index) => (
              <motion.div
                key={section.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                className="group relative bg-white/[0.02] border border-white/5 rounded-3xl p-6 sm:p-8 transition-all hover:border-white/10 hover:bg-white/[0.03] hover:shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
              >
                {/* Reordering Controls */}
                <div className="absolute -left-4 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 z-20">
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    disabled={index === 0}
                    onClick={() => moveSection(index, 'up')}
                    className="h-7 w-7 rounded-full bg-[#0A0F1A] border border-white/10 text-slate-400 hover:text-[#2DD4BF] hover:border-[#2DD4BF]/30 shadow-xl disabled:opacity-20"
                  >
                    <ChevronUp className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    disabled={index === sections.length - 1}
                    onClick={() => moveSection(index, 'down')}
                    className="h-7 w-7 rounded-full bg-[#0A0F1A] border border-white/10 text-slate-400 hover:text-[#2DD4BF] hover:border-[#2DD4BF]/30 shadow-xl disabled:opacity-20"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </Button>
                </div>

                {/* Block Header */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-[#2DD4BF]/10 text-[11px] font-bold text-[#2DD4BF] border border-[#2DD4BF]/20">
                      {index + 1}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-200 transition-colors">
                      {section.type} block
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeSection(section.id!)}
                    className="h-9 w-9 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-colors"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </Button>
                </div>

                {/* Block Input Content */}
                <div className="relative">
                  {section.type === 'text' && (
                    <Textarea
                      placeholder="Share your experience, describe the trail, or tell a story..."
                      value={section.content}
                      onChange={(e) => updateSection(section.id!, { content: e.target.value })}
                      className="bg-black/20 border-white/5 text-slate-300 min-h-[160px] focus:border-[#2DD4BF]/30 rounded-2xl resize-none text-base leading-relaxed placeholder:text-slate-600 [scrollbar-width:thin]"
                    />
                  )}

                  {section.type === 'quote' && (
                    <div className="relative">
                      <Quote className="absolute -left-2 -top-2 h-8 w-8 text-[#2DD4BF]/10 rotate-180" />
                      <Textarea
                        placeholder="Enter a quote that resonates..."
                        value={section.content}
                        onChange={(e) => updateSection(section.id!, { content: e.target.value })}
                        className="bg-black/20 border-white/5 text-[#2DD4BF] font-display italic text-xl min-h-[100px] focus:border-[#2DD4BF]/30 rounded-2xl resize-none px-6 py-4 placeholder:text-slate-700"
                      />
                    </div>
                  )}

                  {section.type === 'image' && (
                    <div className="grid gap-6">
                      <ImageUpload
                        value={section.image}
                        onChange={(val) => updateSection(section.id!, { image: val as string })}
                        className="border-none p-0 bg-transparent"
                      />
                      <div className="grid gap-2.5">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1">Image Caption</Label>
                        <Input
                          placeholder="Describe this moment..."
                          value={section.caption}
                          onChange={(e) => updateSection(section.id!, { caption: e.target.value })}
                          className="bg-black/20 border-white/5 text-slate-300 focus:border-[#2DD4BF]/30 rounded-xl h-11 placeholder:text-slate-600"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty State */}
          {sections.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-24 border-2 border-dashed border-white/5 rounded-[3rem] bg-white/[0.01]"
            >
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-[#2DD4BF]/20 blur-3xl rounded-full" />
                <Plus className="relative h-14 w-14 text-slate-800 opacity-50" />
              </div>
              <p className="text-slate-400 text-sm font-medium tracking-wide">Your story canvas is empty.</p>
              <p className="text-slate-600 text-[11px] uppercase tracking-widest mt-2">Add blocks to begin the journey</p>
              
              <div className="flex gap-4 mt-10">
                 <Button 
                  type="button"
                  variant="outline" 
                  size="sm"
                  onClick={() => addSection('text')}
                  className="bg-[#2DD4BF]/5 border-[#2DD4BF]/20 text-[#2DD4BF] hover:bg-[#2DD4BF] hover:text-[#05070A] rounded-full px-8 h-11 font-bold uppercase tracking-tighter transition-all duration-500"
                >
                  Start Writing
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
      
      {/* Dynamic Status Footer */}
      <div className="sticky bottom-0 z-30 px-8 py-4 bg-[#0A0F1A]/95 backdrop-blur-xl border-t border-white/5 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate-500 flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            {sections.length} Active Block{sections.length !== 1 ? 's' : ''}
          </span>
          {sections.length > 0 && (
            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#2DD4BF]/60">
              Draft Autosaved
            </span>
          )}
        </div>
        <div className="flex gap-1.5">
          <div className="h-1 w-1 rounded-full bg-[#2DD4BF]/40" />
          <div className="h-1 w-1 rounded-full bg-[#2DD4BF]/20" />
          <div className="h-1 w-1 rounded-full bg-[#2DD4BF]/10" />
        </div>
      </div>
    </div>
  );
};

export default JournalEditor;