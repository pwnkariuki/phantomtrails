import { PostSection } from "@/data/posts";
import { motion } from "framer-motion";
import { User, Calendar } from "lucide-react";

interface JournalPreviewProps {
  title: string;
  tag: string;
  author: string;
  coverImage: string;
  sections: PostSection[];
}

const JournalPreview = ({ title, tag, author, coverImage, sections }: JournalPreviewProps) => {
  const date = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="bg-[#05070A] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl max-h-[70vh] overflow-y-auto scrollbar-hide">
      {/* Hero Preview */}
      <div className="relative h-[40vh] w-full overflow-hidden">
        {coverImage ? (
          <img 
            src={coverImage} 
            alt="Cover" 
            className="w-full h-full object-cover opacity-60 transition-all"
          />
        ) : (
          <div className="w-full h-full bg-slate-900 flex items-center justify-center text-slate-700 font-display uppercase tracking-widest">
            no cover image
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-[#05070A]/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-2 py-0.5 bg-[#2DD4BF] text-[#05070A] text-[8px] font-bold lowercase tracking-widest rounded-full uppercase">
              {tag || "category"}
            </span>
            <div className="h-px w-8 bg-white/20" />
            <span className="text-white/40 text-[8px] font-bold lowercase tracking-widest">
              5 min read
            </span>
          </div>
          
          <h1 className="text-2xl md:text-3xl font-display font-extrabold tracking-tighter text-white mb-4 leading-tight uppercase">
            {title || "UNTITLED JOURNEY"}
          </h1>

          <div className="flex items-center gap-4 text-white/50 text-[10px] font-bold lowercase tracking-wider">
            <div className="flex items-center gap-1">
              <User className="w-3 h-3 text-[#2DD4BF]" />
              <span>by {author || "phantom explorer"}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#2DD4BF]" />
              <span>{date.toLowerCase()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Preview */}
      <div className="px-8 py-12">
        <div className="max-w-2xl mx-auto space-y-12">
          {sections.length === 0 ? (
            <div className="text-center py-20 text-slate-600 italic font-medium">
              No content added yet. Add blocks in the &quot;Editor&quot; tab to see them here.
            </div>
          ) : (
            sections.map((section, idx) => (
              <div key={section.id || idx}>
                {section.type === 'text' && (
                  <p className="text-slate-300 text-base leading-relaxed font-sans">
                    {section.content || "(Empty text block)"}
                  </p>
                )}
                
                {section.type === 'quote' && (
                  <blockquote className="relative py-4 px-6 border-l-2 border-[#2DD4BF]/50">
                    <p className="text-xl font-display italic font-light text-white leading-tight">
                      &ldquo;{section.content || "(Empty quote block)"}&rdquo;
                    </p>
                  </blockquote>
                )}

                {section.type === 'image' && (
                  <figure className="my-8">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/[0.05] bg-white/5">
                      {section.image ? (
                        <img 
                          src={section.image} 
                          alt={section.caption} 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-700 uppercase text-[10px] font-bold tracking-widest">
                          image placeholder
                        </div>
                      )}
                    </div>
                    {section.caption && (
                      <figcaption className="text-center mt-4 text-slate-500 text-xs font-medium lowercase tracking-wide">
                        \u2014 {section.caption.toLowerCase()}
                      </figcaption>
                    )}
                  </figure>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default JournalPreview;