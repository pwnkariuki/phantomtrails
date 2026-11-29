"use client";

import { useEffect, useState } from "react";
import { POSTS, Post, PostSection } from "@/data/posts";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Plus, 
  Search, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  ExternalLink,
  Loader2,
  Eye,
  Layout,
} from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { motion } from "framer-motion";
import ImageUpload from "./ImageUpload";
import JournalEditor from "./JournalEditor";
import JournalPreview from "./JournalPreview";

const AdminPosts = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [posts, setPosts] = useState<Post[]>(POSTS);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("/api/posts");
        if (response.ok) {
          const data: Post[] = await response.json();
          setPosts(data);
        }
      } catch {
        // Keep the bundled fallback posts when the API is unreachable.
      }
    };

    fetchPosts();
  }, []);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    tag: "",
    author: "Brian",
    coverImage: "",
    sections: [] as PostSection[]
  });

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.tag.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const resetForm = () => {
    setFormData({
      title: "",
      tag: "",
      author: "Brian",
      coverImage: "",
      sections: []
    });
  };

  const handleDelete = async (id: string, title: string) => {
    const response = await fetch("/api/posts/" + id, { method: "DELETE" });

    if (response.ok) {
      setPosts((current) => current.filter((post) => post.id !== id));
      toast.success("Post " + title + " deleted");
    } else {
      toast.error("Failed to delete post");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.coverImage) {
      toast.error("Missing Information", {
        description: "Please provide at least a title and a cover image."
      });
      return;
    }

    setIsSubmitting(true);

    const response = await fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: formData.title,
        tag: formData.tag,
        author: formData.author,
        coverImage: formData.coverImage,
        sections: formData.sections,
      }),
    });

    if (response.ok) {
      const createdPost: Post = await response.json();
      setPosts((current) => [createdPost, ...current]);
      setIsOpen(false);
      resetForm();
      toast.success("New journal post published successfully!", {
        description: "Your story is now live on the trails.",
      });
    } else {
      toast.error("Failed to publish post");
    }

    setIsSubmitting(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2 uppercase tracking-tight">Journal Posts</h1>
          <p className="text-slate-400">Manage your cinematic visual stories and updates.</p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={(val) => { setIsOpen(val); if(!val) resetForm(); }}>
          <DialogTrigger asChild>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="bg-gradient-to-r from-[#2DD4BF] to-[#0ea5e9] text-[#05070A] hover:opacity-90 font-bold uppercase tracking-widest text-[10px] rounded-full px-8 h-10 gap-2 shadow-[0_0_20px_rgba(45,212,191,0.2)] border-none transition-all duration-300">
                <Plus className="h-4 w-4" /> New Post
              </Button>
            </motion.div>
          </DialogTrigger>
          <DialogContent className="bg-[#0A0F1A] border-white/10 text-slate-200 sm:max-w-[900px] max-h-[90vh] p-0 overflow-hidden">
            <div className="flex flex-col h-full">
              <DialogHeader className="p-8 border-b border-white/5">
                <DialogTitle className="text-2xl font-display uppercase tracking-tight text-white">Create New Post</DialogTitle>
                <DialogDescription className="text-slate-400">
                  Craft your story with rich content blocks and media.
                </DialogDescription>
              </DialogHeader>

              <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                <Tabs defaultValue="editor" className="w-full">
                  <TabsList className="bg-white/5 border border-white/10 mb-8 p-1">
                    <TabsTrigger value="editor" className="gap-2 data-[state=active]:bg-[#2DD4BF] data-[state=active]:text-[#05070A]">
                      <Layout className="h-4 w-4" /> Editor
                    </TabsTrigger>
                    <TabsTrigger value="preview" className="gap-2 data-[state=active]:bg-[#2DD4BF] data-[state=active]:text-[#05070A]">
                      <Eye className="h-4 w-4" /> Live Preview
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="editor" className="space-y-8 mt-0 border-none p-0">
                    {/* Meta Info */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        <div className="grid gap-2">
                          <Label htmlFor="title" className="text-slate-300 uppercase tracking-widest text-[10px] font-bold">Post Title</Label>
                          <Input 
                            id="title" 
                            value={formData.title}
                            onChange={(e) => setFormData({...formData, title: e.target.value})}
                            placeholder="e.g. The Midnight Ascent of Mt. Kenya" 
                            className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 focus:border-[#2DD4BF]/30 rounded-xl"
                            required
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="tag" className="text-slate-300 uppercase tracking-widest text-[10px] font-bold">Category</Label>
                            <Input 
                              id="tag" 
                              value={formData.tag}
                              onChange={(e) => setFormData({...formData, tag: e.target.value})}
                              placeholder="e.g. Expedition" 
                              className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 focus:border-[#2DD4BF]/30 rounded-xl"
                              required
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="author" className="text-slate-300 uppercase tracking-widest text-[10px] font-bold">Author</Label>
                            <Input 
                              id="author" 
                              value={formData.author}
                              onChange={(e) => setFormData({...formData, author: e.target.value})}
                              placeholder="Brian Phantom" 
                              className="bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 focus:border-[#2DD4BF]/30 rounded-xl"
                              required
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-2">
                        <Label className="text-slate-300 uppercase tracking-widest text-[10px] font-bold mb-2">Cover Image</Label>
                        <ImageUpload 
                          value={formData.coverImage} 
                          onChange={(val) => setFormData({...formData, coverImage: val as string})} 
                        />
                      </div>
                    </div>

                    <div className="h-px bg-white/5" />

                    {/* Content Editor */}
                    <JournalEditor 
                      sections={formData.sections} 
                      onChange={(sections) => setFormData({...formData, sections})} 
                    />
                  </TabsContent>

                  <TabsContent value="preview" className="mt-0 border-none p-0">
                    <JournalPreview 
                      title={formData.title}
                      tag={formData.tag}
                      author={formData.author}
                      coverImage={formData.coverImage}
                      sections={formData.sections}
                    />
                  </TabsContent>
                </Tabs>
              </div>

              <DialogFooter className="p-8 bg-white/[0.02] border-t border-white/5 gap-2">
                <Button 
                  type="button" 
                  variant="ghost" 
                  onClick={() => setIsOpen(false)}
                  className="text-slate-400 hover:text-white rounded-xl"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="bg-gradient-to-r from-[#2DD4BF] to-[#0ea5e9] text-[#05070A] hover:opacity-90 font-bold uppercase tracking-widest text-[10px] rounded-full px-8 h-10"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Publishing...
                    </>
                  ) : (
                    "Publish Post"
                  )}
                </Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-[#0A0F1A] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/5">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input 
              placeholder="Search posts..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11 bg-white/5 border-white/10 text-slate-200 placeholder:text-slate-600 focus:border-[#2DD4BF]/30 transition-all rounded-xl h-12"
            />
          </div>
        </div>

        <Table>
          <TableHeader className="bg-white/[0.02]">
            <TableRow className="hover:bg-transparent border-white/5">
              <TableHead className="text-slate-500 uppercase tracking-widest text-[10px] font-bold py-6">Title</TableHead>
              <TableHead className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">Category</TableHead>
              <TableHead className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">Date</TableHead>
              <TableHead className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">Status</TableHead>
              <TableHead className="text-right text-slate-500 uppercase tracking-widest text-[10px] font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPosts.map((post) => (
              <TableRow key={post.id} className="hover:bg-white/[0.02] border-white/5 transition-colors group">
                <TableCell className="py-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-10 w-16 overflow-hidden rounded-lg border border-white/10">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="h-full w-full object-cover transition-transform group-hover:scale-110"
                      />
                    </div>
                    <div>
                      <div className="text-slate-200 font-medium line-clamp-1">{post.title}</div>
                      <div className="text-[11px] text-slate-500">by {post.author}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="px-3 py-1 rounded-full bg-[#2DD4BF]/10 text-[#2DD4BF] text-[10px] font-bold uppercase tracking-widest">
                    {post.tag}
                  </span>
                </TableCell>
                <TableCell className="text-slate-400 text-sm">{post.date}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                    <span className="text-slate-300 text-xs font-medium">Published</span>
                  </div>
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
                        <Edit2 className="h-3.5 w-3.5 text-[#2DD4BF]" /> Edit Post
                      </DropdownMenuItem>
                      <DropdownMenuItem className="gap-2 focus:bg-white/5 cursor-pointer">
                        <ExternalLink className="h-3.5 w-3.5" /> View Live
                      </DropdownMenuItem>
                      <div className="h-px bg-white/5 my-1" />
                      <DropdownMenuItem 
                        className="gap-2 focus:bg-red-400/10 text-red-400 cursor-pointer"
                        onClick={() => handleDelete(post.id, post.title)}
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete Post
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

export default AdminPosts;
