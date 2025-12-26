"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Sidebar } from "@/components/ui/modern-side-bar";
import { ParticleTextEffect } from "@/components/ui/particle-text-effect";
import {
    ArrowUpIcon,
    Paperclip,
    Mic,
    Video,
    FileText,
    PenTool,
    Menu,
    Rocket,
    CheckCircle2,
    FileCode,
    ChevronDown,
    History,
    Play,
    Loader2,
    Globe,
    Sparkles,
    Image as ImageIcon,
    Download,
    Github,
    Share2,
    Maximize2,
    Monitor,
    Smartphone,
    RotateCcw,
    Settings2,
    Plus,
    Volume2,
    Type,
    ArrowLeft,
    ChevronRight,
    Search,
    User,
    Settings,
    Code2,
    UserPlus,
    ChevronUp,
    X,
    FolderKanban,
    CalendarDays
} from "lucide-react";

// --- Types ---
type ViewState = "landing" | "video" | "image" | "blog" | "chat" | "campaigns" | "review" | "calendar" | "posts" | "analytics";

// --- Components ---

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    onClick: () => void;
}

function FeatureCard({ icon, title, description, onClick }: FeatureCardProps) {
    return (
        <button
            onClick={onClick}
            className="flex items-start gap-4 p-5 bg-[#1A1A1A]/80 hover:bg-[#252525] border border-neutral-800 rounded-2xl transition-all text-left w-full group"
        >
            <div className="p-3 bg-neutral-900 rounded-xl text-neutral-400 group-hover:text-white transition-colors">
                {icon}
            </div>
            <div className="flex flex-col gap-1">
                <span className="text-white font-medium text-base">{title}</span>
                <span className="text-neutral-500 text-sm leading-tight">{description}</span>
            </div>
        </button>
    );
}

interface AutoResizeProps {
    minHeight: number;
    maxHeight?: number;
}

function useAutoResizeTextarea({ minHeight, maxHeight }: AutoResizeProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const adjustHeight = useCallback(
        (reset?: boolean) => {
            const textarea = textareaRef.current;
            if (!textarea) return;

            if (reset) {
                textarea.style.height = `${minHeight}px`;
                return;
            }

            textarea.style.height = `${minHeight}px`; // reset first
            const newHeight = Math.max(
                minHeight,
                Math.min(textarea.scrollHeight, maxHeight ?? Infinity)
            );
            textarea.style.height = `${newHeight}px`;
        },
        [minHeight, maxHeight]
    );

    useEffect(() => {
        if (textareaRef.current) textareaRef.current.style.height = `${minHeight}px`;
    }, [minHeight]);

    return { textareaRef, adjustHeight };
}

// --- Main Component ---

export default function RuixenMoonChat() {
    const [view, setView] = useState<ViewState>("landing");
    const [message, setMessage] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const { textareaRef, adjustHeight } = useAutoResizeTextarea({
        minHeight: 48,
        maxHeight: 150,
    });

    const handleSend = () => {
        if (!message.trim()) return;
        if (view === "landing") setView("chat");
        setIsGenerating(true);
        setMessage("");
        adjustHeight(true);

        // Simulating generation process
        setTimeout(() => {
            setIsGenerating(false);
        }, 3000);
    };

    const handleFeatureClick = (type: ViewState) => {
        setView(type);
    };

    const resetToStart = () => {
        setView("landing");
    };

    // --- Render Helpers ---

    const renderLanding = () => (
        <div className="relative w-full h-screen flex flex-col items-center overflow-hidden bg-black">
            <div className="absolute inset-0 z-0">
                <ParticleTextEffect />
            </div>

            <Sidebar isOpenState={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} onNavigate={(v) => { setView(v as ViewState); setIsSidebarOpen(false); }} />

            {/* Top Left Menu Button */}
            {!isSidebarOpen && (
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="fixed top-6 left-6 z-50 p-3 rounded-lg bg-black/20 backdrop-blur-md shadow-md border border-white/10 hover:bg-white/20 transition-all duration-200"
                >
                    <Menu className="h-5 w-5 text-white" />
                </button>
            )}

            {/* Content Wrapper */}
            <div className="relative z-10 flex flex-col items-center w-full h-full">
                {/* Centered AI Title */}
                <div className="flex-1 w-full flex flex-col items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-4xl font-semibold text-white drop-shadow-sm">
                            How Can I Help You Today
                        </h1>
                        <p className="mt-2 text-neutral-400">
                            Build something amazing — just start typing below.
                        </p>
                    </div>
                </div>

                {/* Input Box Section */}
                <div className="w-full max-w-4xl mb-[10vh] px-4 space-y-8">
                    <div className="relative bg-black/60 backdrop-blur-xl rounded-2xl border border-neutral-800 shadow-2xl overflow-hidden">
                        <Textarea
                            ref={textareaRef}
                            value={message}
                            onChange={(e) => {
                                setMessage(e.target.value);
                                adjustHeight();
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSend();
                                }
                            }}
                            placeholder="Type your request..."
                            className={cn(
                                "w-full px-5 py-4 resize-none border-none shadow-none",
                                "bg-transparent text-white text-base",
                                "focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-neutral-500 min-h-[56px]"
                            )}
                            style={{ overflow: "hidden" }}
                        />

                        <div className="flex items-center justify-between p-4 border-t border-neutral-800/50">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="text-neutral-400 hover:text-white"
                            >
                                <Paperclip className="w-5 h-5" />
                            </Button>

                            <div className="flex items-center gap-3">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="text-neutral-400 hover:text-white"
                                >
                                    <Mic className="w-5 h-5" />
                                </Button>
                                <Button
                                    onClick={handleSend}
                                    disabled={!message.trim()}
                                    size="icon"
                                    className={cn(
                                        "rounded-xl transition-all h-10 w-10",
                                        message.trim() ? "bg-white text-black hover:bg-neutral-200" : "bg-neutral-800 text-neutral-500 cursor-not-allowed"
                                    )}
                                >
                                    <ArrowUpIcon className="w-5 h-5" />
                                    <span className="sr-only">Send</span>
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* 2x2 Feature Grid - Image 1 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FeatureCard
                            icon={<Sparkles className="w-6 h-6" />}
                            title="Try Gemini 3 Flash"
                            description="Our most intelligent model to date."
                            onClick={() => handleFeatureClick("image")}
                        />
                        <FeatureCard
                            icon={<ImageIcon className="w-6 h-6" />}
                            title="Explore Nano Banana Pro"
                            description="State-of-the-art image generation and editing."
                            onClick={() => handleFeatureClick("image")}
                        />
                        <FeatureCard
                            icon={<Video className="w-6 h-6" />}
                            title="Video Generation"
                            description="Our best video generation model, now with sound effects."
                            onClick={() => handleFeatureClick("video")}
                        />
                        <FeatureCard
                            icon={<PenTool className="w-6 h-6" />}
                            title="Blog & Script Generator"
                            description="Generate high-quality scripts, blog posts, and audio content."
                            onClick={() => handleFeatureClick("blog")}
                        />
                    </div>
                </div>
            </div>
        </div>
    );

    const renderVideoView = () => (
        <div className="flex flex-col w-full h-screen bg-[#0F0F0F] text-[#E5E5E5] overflow-hidden">
            <Sidebar isOpenState={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} onNavigate={(v) => { setView(v as ViewState); setIsSidebarOpen(false); }} />
            {/* Top Bar - Image 2 */}
            <header className="h-14 border-b border-neutral-800 flex items-center justify-between px-4 bg-[#0F0F0F]">
                <div className="flex items-center gap-4">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={resetToStart}
                        className="text-neutral-400 hover:text-white gap-2 bg-neutral-900 h-9"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to start
                    </Button>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium">
                    <span>Veo Studio</span>
                    <PenTool className="w-3.5 h-3.5 text-neutral-500" />
                </div>
                <div className="flex items-center gap-4">
                    <RotateCcw className="w-4 h-4 text-neutral-500 cursor-pointer hover:text-white transition-colors" />
                    <Download className="w-4 h-4 text-neutral-500 cursor-pointer hover:text-white transition-colors" />
                    <Github className="w-4 h-4 text-neutral-500 cursor-pointer hover:text-white transition-colors" />
                    <Rocket className="w-4 h-4 text-neutral-500 cursor-pointer hover:text-white transition-colors" />
                    <Share2 className="w-4 h-4 text-neutral-500 cursor-pointer hover:text-white transition-colors" />
                    <ChevronDown className="w-4 h-4 text-neutral-500 cursor-pointer" />
                </div>
            </header>

            <div className="flex flex-1">
                {/* Left Assistant - Image 2 */}
                <div className="w-[380px] border-r border-neutral-800 flex flex-col bg-[#161616]">
                    <div className="flex items-center justify-between p-4 border-b border-neutral-800/50">
                        <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                            Code Assistant
                        </div>
                        <div className="flex items-center gap-2">
                            <Settings2 className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                            <RotateCcw className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                        </div>
                    </div>
                    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6">
                        <div className="w-24 h-24 border border-neutral-800 flex items-center justify-center rotate-45 transform">
                            <Sparkles className="w-8 h-8 text-neutral-700 -rotate-45" />
                        </div>
                        <p className="text-neutral-500 text-sm max-w-[200px]">
                            Add new features or easily modify this app with a prompt
                        </p>
                    </div>
                    <div className="p-4 bg-neutral-900/30 m-4 rounded-xl border border-neutral-800">
                        <Textarea
                            placeholder="Make changes, add new features, ask for anything"
                            className="bg-transparent border-none focus-visible:ring-0 resize-none min-h-[40px] text-sm"
                        />
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-neutral-800/50">
                            <div className="flex items-center gap-2">
                                <Maximize2 className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                                <Mic className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                                <Plus className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                            </div>
                            <ArrowUpIcon className="w-4 h-4 text-neutral-700" />
                        </div>
                    </div>
                </div>

                {/* Right Preview - Image 2 */}
                <div className="flex-1 bg-black flex flex-col relative">
                    <div className="flex items-center justify-between p-3 border-b border-neutral-800">
                        <div className="flex items-center gap-1 bg-neutral-900 rounded-lg p-0.5">
                            <Button variant="ghost" size="sm" className="bg-neutral-800 text-white h-7 px-3">
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
                                Preview
                            </Button>
                            <Button variant="ghost" size="sm" className="text-neutral-500 h-7 px-3 hover:text-white">Code</Button>
                        </div>
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" size="sm" className="text-neutral-500 gap-2 h-7 hover:text-white">
                                <Maximize2 className="w-3.5 h-3.5" />
                                Fullscreen
                            </Button>
                            <div className="h-4 w-px bg-neutral-800 mx-1" />
                            <Button variant="ghost" size="sm" className="text-neutral-500 gap-2 h-7 hover:text-white">
                                <Monitor className="w-3.5 h-3.5" />
                                Device
                                <ChevronDown className="w-3.5 h-3.5" />
                            </Button>
                        </div>
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                        {/* Centered generation state placeholder */}
                        <div className="text-center space-y-4">
                            <Loader2 className="w-8 h-8 text-neutral-700 animate-spin mx-auto" />
                            <div className="space-y-1">
                                <h3 className="text-lg font-medium text-white">I'm generating the preview.</h3>
                                <p className="text-neutral-500 text-sm">Hold on for a moment.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderImageView = () => (
        <div className="flex flex-col w-full h-screen bg-[#0D0D0D] text-[#E5E5E5] overflow-hidden">
            <Sidebar isOpenState={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} onNavigate={(v) => { setView(v as ViewState); setIsSidebarOpen(false); }} />
            {/* Header - Image 3 */}
            <header className="h-14 border-b border-neutral-800 flex items-center justify-between px-4 bg-[#0D0D0D]">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(true)} className="text-neutral-400 hover:text-white">
                        <Menu className="w-5 h-5" />
                    </Button>
                    <div className="flex items-center gap-2">
                        <span className="text-sm">Untitled prompt</span>
                        <PenTool className="w-3.5 h-3.5 text-neutral-500" />
                    </div>
                    <span className="text-xs text-neutral-600 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800">11 tokens</span>
                </div>
                <div className="flex items-center gap-4">
                    <Rocket className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                    <Share2 className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                    <RotateCcw className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                    <Plus className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                    <History className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                    <Button onClick={resetToStart} variant="ghost" size="sm" className="text-neutral-500 hover:text-white">Back</Button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                <div className="flex-1 flex flex-col p-8 overflow-y-auto relative bg-[#0D0D0D]">
                    <div className="flex-1 flex flex-col items-center justify-center space-y-12 pb-24">
                        <h2 className="text-4xl font-semibold tracking-tight text-white mt-12 text-center max-w-3xl">
                            Link a paid API key to access Nano Banana Pro
                        </h2>

                        {/* Static gallery boxes - Image 3 inspired */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
                            {[
                                "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=400&auto=format&fit=crop",
                                "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=400&auto=format&fit=crop",
                                "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=400&auto=format&fit=crop"
                            ].map((url, i) => (
                                <div key={i} className="space-y-4">
                                    <div className="aspect-[4/3] rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900 group relative">
                                        <img src={url} alt="Gallery item" className="w-full h-full object-cover grayscale opacity-50 transition-all group-hover:grayscale-0 group-hover:opacity-100" />
                                        <div className="absolute top-2 left-2 p-1.5 bg-black/60 rounded-lg text-white">
                                            <ImageIcon className="w-4 h-4" />
                                        </div>
                                    </div>
                                    <p className="text-xs text-neutral-500 leading-relaxed italic">
                                        {i === 0 && "Create a fashion product collage on a brown corkboard based on this outfit."}
                                        {i === 1 && "Create an orthographic blueprint that describes this building in plan."}
                                        {i === 2 && "Create an illustrated explainer, detailing the physics of the fluid dynamics."}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="w-full max-w-md text-center">
                            <p className="text-sm text-neutral-500 mb-6 leading-relaxed">
                                Nano Banana Pro is only available for paid tier users. Link a paid API key to access higher rate limits, advanced features, and more.
                            </p>
                            <Button className="bg-[#D4E26F] hover:bg-[#C5D160] text-black px-8 h-10 rounded-lg font-medium transition-transform active:scale-95">
                                Link API Key
                            </Button>
                        </div>
                    </div>

                    {/* Fixed Prompt Input at bottom */}
                    <div className="sticky bottom-0 left-0 right-0 py-6 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/90 to-transparent">
                        <div className="max-w-4xl mx-auto bg-[#1A1A1A] rounded-2xl border border-neutral-800 p-2 shadow-2xl">
                            <Textarea
                                placeholder="Generate an image of a banana wearing a costume."
                                className="bg-transparent border-none focus-visible:ring-0 resize-none min-h-[40px] px-4 py-2 text-sm text-white"
                            />
                            <div className="flex items-center justify-between px-3 pb-2 pt-1 border-t border-neutral-800/30 mt-1">
                                <RotateCcw className="w-4 h-4 text-neutral-600 hover:text-white cursor-pointer transition-colors" />
                                <div className="flex items-center gap-4">
                                    <Plus className="w-4 h-4 text-neutral-600 hover:text-white cursor-pointer transition-colors" />
                                    <Button size="sm" className="bg-neutral-800 hover:bg-white hover:text-black text-white px-4 h-8 rounded-lg text-xs flex items-center gap-2 transition-all">
                                        Run
                                        <div className="flex items-center gap-0.5 border border-neutral-700 rounded px-1 text-[10px]">
                                            <span>Ctrl</span>
                                            <ChevronRight className="w-2.5 h-2.5 rotate-90" />
                                        </div>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar - Image 3 */}
                <div className="w-[280px] bg-[#121212] border-l border-neutral-800 flex flex-col p-4 overflow-y-auto">
                    <div className="flex items-center justify-between mb-8">
                        <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Run settings</span>
                        <div className="flex items-center gap-3">
                            <Code2 className="w-4 h-4 text-neutral-600" />
                            <div className="p-1.5 bg-neutral-800 rounded-lg cursor-pointer hover:bg-neutral-700">
                                <RotateCcw className="w-3.5 h-3.5 text-neutral-400" />
                            </div>
                            <X className="w-4 h-4 text-neutral-600 cursor-pointer hover:text-white" />
                        </div>
                    </div>

                    <div className="space-y-8">
                        {/* Model Selector Card */}
                        <div className="p-3 bg-neutral-900/50 border border-neutral-800 rounded-xl space-y-2">
                            <h4 className="text-xs font-medium text-white">Nano Banana Pro</h4>
                            <p className="text-[10px] text-neutral-500 leading-relaxed uppercase tracking-tighter">
                                gemini-3-pro-image-preview
                            </p>
                            <p className="text-[11px] text-neutral-400 leading-relaxed">
                                State-of-the-art image generation and editing model.
                            </p>
                        </div>

                        {/* System Instructions */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">System instructions</label>
                            <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-xl">
                                <p className="text-xs text-neutral-600">Optional tone and style instructions for the model</p>
                            </div>
                        </div>

                        {/* API Key Modal */}
                        <div className="p-3 bg-neutral-950 border border-neutral-800/50 rounded-xl space-y-2">
                            <h4 className="text-[11px] font-medium text-white">No API Key</h4>
                            <p className="text-[11px] text-neutral-500 leading-relaxed">
                                Switch to a paid API key to unlock higher quota and more features.
                            </p>
                        </div>

                        {/* Sliders */}
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <label className="text-xs text-neutral-400">Temperature</label>
                                <span className="text-xs text-neutral-500 border border-neutral-800 px-2 py-0.5 rounded bg-neutral-900">1</span>
                            </div>
                            <div className="h-1.5 bg-neutral-800 rounded-full relative">
                                <div className="absolute left-full top-1/2 -translate-y-1/2 -translate-x-full w-4 h-4 bg-white rounded-full shadow-lg border-2 border-neutral-900 cursor-pointer" />
                            </div>
                        </div>

                        {/* Dropdowns */}
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs text-neutral-400">Aspect ratio</label>
                                <div className="flex items-center justify-between bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-sm group cursor-pointer hover:border-neutral-700 transition-colors">
                                    <span className="text-white">Auto</span>
                                    <ChevronDown className="w-4 h-4 text-neutral-600" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs text-neutral-400">Resolution</label>
                                <div className="flex items-center justify-between bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-sm group cursor-pointer hover:border-neutral-700 transition-colors">
                                    <span className="text-white">1K</span>
                                    <ChevronDown className="w-4 h-4 text-neutral-600" />
                                </div>
                            </div>
                        </div>

                        {/* Tools Accordion */}
                        <div className="pt-6 border-t border-neutral-800 mt-8 space-y-4">
                            <div className="flex items-center justify-between text-xs text-neutral-500 uppercase tracking-widest font-bold cursor-pointer hover:text-neutral-300 transition-colors">
                                <span>Tools</span>
                                <ChevronDown className="w-4 h-4" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderBlogView = () => (
        <div className="flex flex-col w-full h-screen bg-[#0E0E0E] text-[#E5E5E5] overflow-hidden">
            <Sidebar isOpenState={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} onNavigate={(v) => { setView(v as ViewState); setIsSidebarOpen(false); }} />
            {/* Header - Image 4 */}
            <header className="h-14 border-b border-neutral-800 flex items-center justify-between px-4 bg-[#0E0E0E]">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(true)} className="text-neutral-400 hover:text-white">
                        <Menu className="w-5 h-5" />
                    </Button>
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">Playground</span>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Share2 className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                    <History className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                    <RotateCcw className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                    <Plus className="w-4 h-4 text-neutral-500 hover:text-white cursor-pointer" />
                    <Button onClick={resetToStart} variant="ghost" size="sm" className="text-neutral-500 hover:text-white">Back</Button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Main Content Pane */}
                <div className="flex-1 flex flex-col bg-[#0A0A0A] border-r border-neutral-800">
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-800">
                        {/* Left Column: Raw Structure */}
                        <div className="bg-[#0A0A0A] p-6 space-y-4 overflow-y-auto">
                            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase mb-4 tracking-wider">
                                <Type className="w-3.5 h-3.5" />
                                Raw Structure
                            </div>
                            <p className="text-sm text-neutral-500 italic">
                                The below reflects how to structure your script in your API request.
                            </p>
                            <div className="p-6 bg-neutral-900/40 rounded-2xl border border-neutral-800/50 space-y-4 font-mono text-sm leading-relaxed text-neutral-400">
                                <p>Read aloud in a warm, welcoming tone</p>
                                <p>Speaker 1: Hello! We're excited to show you our native speech capabilities</p>
                                <p>Speaker 2: Where you can direct a voice, create realistic dialog, and so much more. Edit these placeholders to get started.</p>
                            </div>
                        </div>

                        {/* Right Column: Script Builder */}
                        <div className="bg-[#0A0A0A] p-6 space-y-8 overflow-y-auto border-l border-neutral-800">
                            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 uppercase mb-4 tracking-wider">
                                <FileText className="w-3.5 h-3.5" />
                                Script Builder
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-medium text-neutral-400">Style instructions</label>
                                <div className="p-4 bg-neutral-900 rounded-xl border border-neutral-800">
                                    <span className="text-sm text-white">Read aloud in a warm, welcoming tone</span>
                                </div>
                            </div>

                            <div className="space-y-8 mt-6">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full shadow-[0_0_8px_rgba(234,179,8,0.4)]" />
                                        <span className="text-xs text-neutral-400 font-medium bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full">Speaker 1</span>
                                    </div>
                                    <p className="text-sm text-white pl-5 leading-relaxed">
                                        Hello! We're excited to show you our native speech capabilities
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2.5 h-2.5 bg-purple-500 rounded-full shadow-[0_0_8px_rgba(168,85,247,0.4)]" />
                                        <span className="text-xs text-neutral-400 font-medium bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full">Speaker 2</span>
                                    </div>
                                    <p className="text-sm text-white pl-5 leading-relaxed">
                                        Where you can direct a voice, create realistic dialog, and so much more. Edit these placeholders to get started.
                                    </p>
                                </div>
                            </div>

                            <Button variant="ghost" className="w-full h-14 rounded-xl border border-dashed border-neutral-800 hover:border-neutral-600 hover:bg-neutral-900 gap-2 text-neutral-400 mt-4">
                                <Plus className="w-4 h-4" />
                                Add dialog
                            </Button>
                        </div>
                    </div>

                    {/* Bottom Toolbar */}
                    <div className="h-16 border-t border-neutral-800 bg-[#0E0E0E] flex items-center justify-between px-4">
                        <div className="flex items-center gap-2">
                            <RotateCcw className="w-4 h-4 text-neutral-600 hover:text-white cursor-pointer transition-colors" />
                            <div className="h-4 w-px bg-neutral-800 mx-2" />
                            <div className="flex items-center gap-1 overflow-x-auto">
                                <Button variant="ghost" size="sm" className="text-neutral-400 gap-2 hover:bg-neutral-900 px-3 h-9 rounded-lg whitespace-nowrap">
                                    <Volume2 className="w-4 h-4" />
                                    Audio voice assistant
                                </Button>
                                <Button variant="ghost" size="sm" className="text-neutral-400 gap-2 hover:bg-neutral-900 px-3 h-9 rounded-lg whitespace-nowrap">
                                    <ImageIcon className="w-4 h-4" />
                                    Movie scene script
                                </Button>
                                <Button variant="ghost" size="sm" className="text-neutral-400 gap-2 hover:bg-neutral-900 px-3 h-9 rounded-lg whitespace-nowrap">
                                    <Mic className="w-4 h-4" />
                                    Podcast transcript
                                </Button>
                            </div>
                        </div>
                        <Button size="sm" className="bg-neutral-100 hover:bg-white text-black font-semibold px-6 h-10 rounded-xl flex items-center gap-3 transition-all active:scale-95 flex-shrink-0">
                            Run
                            <div className="flex items-center gap-0.5 border border-neutral-300/30 rounded px-1.5 text-[10px] text-neutral-500">
                                <span>Ctrl</span>
                                <ChevronRight className="w-2.5 h-2.5 rotate-90" />
                            </div>
                        </Button>
                    </div>
                </div>

                {/* Right Settings Pane - Image 4 */}
                <div className="w-[300px] bg-[#121212] flex flex-col p-4 overflow-y-auto border-l border-neutral-800">
                    <div className="flex items-center justify-between mb-8">
                        <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Run settings</span>
                        <div className="flex items-center gap-3">
                            <Code2 className="w-4 h-4 text-neutral-600" />
                            <div className="p-1.5 bg-neutral-800 rounded-lg cursor-pointer hover:bg-neutral-700">
                                <RotateCcw className="w-3.5 h-3.5 text-neutral-400" />
                            </div>
                            <X className="w-4 h-4 text-neutral-600 cursor-pointer hover:text-white" />
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="p-4 bg-neutral-900/50 border border-neutral-800 rounded-xl space-y-2">
                            <h4 className="text-xs font-medium text-white">Gemini 2.5 Pro Preview TTS</h4>
                            <p className="text-[10px] text-neutral-500 leading-relaxed uppercase tracking-tighter">
                                gemini-2.5-pro-preview-tts
                            </p>
                            <p className="text-[11px] text-neutral-400 leading-relaxed">
                                Our 2.5 Pro text-to-speech audio model optimized for powerful, low-latency speech generation for more natural outputs and easier to steer prompts.
                            </p>
                        </div>

                        {/* API Key Modal */}
                        <div className="p-4 bg-neutral-950 border border-neutral-800/50 rounded-xl space-y-2">
                            <h4 className="text-[11px] font-medium text-white">No API Key</h4>
                            <p className="text-[11px] text-neutral-500 leading-relaxed">
                                Switch to a paid API key to unlock higher quota and more features.
                            </p>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Mode</label>
                            <div className="grid grid-cols-2 gap-2">
                                <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-xl flex flex-col items-center gap-3 text-center group cursor-pointer hover:border-neutral-700 transition-all">
                                    <User className="w-5 h-5 text-neutral-500 group-hover:text-white" />
                                    <span className="text-[10px] text-neutral-400 group-hover:text-white">Single-speaker audio</span>
                                </div>
                                <div className="p-3 bg-blue-900/20 border border-blue-600/50 rounded-xl flex flex-col items-center gap-3 text-center cursor-pointer shadow-[0_0_15px_rgba(37,99,235,0.1)]">
                                    <UserPlus className="w-5 h-5 text-blue-400" />
                                    <span className="text-[10px] text-blue-100">Multi-speaker audio</span>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-neutral-800 space-y-4">
                            <div className="flex items-center justify-between text-xs text-neutral-500 uppercase tracking-widest font-bold cursor-pointer hover:text-neutral-300 transition-colors">
                                <span>Model settings</span>
                                <ChevronDown className="w-4 h-4" />
                            </div>
                        </div>

                        <div className="pt-6 border-t border-neutral-800 space-y-4 pb-8">
                            <div className="flex items-center justify-between text-xs text-neutral-500 uppercase tracking-widest font-bold cursor-pointer hover:text-neutral-300 transition-colors">
                                <span>Voice settings</span>
                                <ChevronUp className="w-4 h-4" />
                            </div>

                            <div className="space-y-4 pl-1">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                                    <span className="text-xs text-neutral-300 font-medium">Speaker 1 settings</span>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs text-neutral-500">Name</label>
                                    <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-3 text-sm text-white focus-within:ring-1 focus-within:ring-white/10 transition-shadow">
                                        Speaker 1
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    // --- State Handlers ---

    const renderReviewView = () => (
        <div className="flex flex-col w-full h-screen bg-[#0A0A0A] text-white overflow-hidden">
            <Sidebar isOpenState={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} onNavigate={(v) => { setView(v as ViewState); setIsSidebarOpen(false); }} />
            <header className="h-16 border-b border-neutral-800 flex items-center justify-between px-6 bg-[#0A0A0A]">
                <div className="flex items-center gap-4">
                    <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-neutral-800 rounded-lg transition-colors">
                        <Menu className="w-5 h-5 text-neutral-400" />
                    </button>
                    <h2 className="text-lg font-semibold tracking-tight">Review</h2>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-lg">
                        <span className="text-xs font-bold text-blue-500">ADMIN</span>
                        <span className="text-xs text-neutral-300">Admin User</span>
                    </div>
                    <button onClick={resetToStart} className="text-xs text-red-500 hover:text-red-400 font-medium">Log out</button>
                </div>
            </header>

            <main className="flex-1 p-10 overflow-y-auto">
                <div className="max-w-5xl mx-auto space-y-10">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-bold tracking-tighter">Review Queue</h1>
                        <p className="text-neutral-500 text-lg">Approve, reject, or request changes for posts.</p>
                    </div>

                    <div className="bg-[#111111] border border-neutral-800 rounded-2xl p-6 shadow-2xl flex items-center gap-8 group hover:border-neutral-700 transition-all duration-300">
                        <div className="w-32 h-24 bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800 flex-shrink-0 relative">
                            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=300&auto=format&fit=crop" alt="Thumbnail" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        </div>
                        <div className="flex-1 space-y-1">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-bold">Q3 Product Launch</h3>
                                <span className="px-2.5 py-1 bg-yellow-500/10 text-yellow-500 text-[10px] font-black uppercase tracking-widest rounded-full border border-yellow-500/20">In Review</span>
                            </div>
                            <p className="text-xs font-bold text-blue-500 uppercase tracking-tighter">Youtube</p>
                            <p className="text-sm text-neutral-400 leading-relaxed italic">Official Launch Trailer</p>
                        </div>
                        <div className="flex items-center gap-6 text-sm font-semibold pl-6 border-l border-neutral-800">
                            <button className="text-neutral-500 hover:text-white transition-colors">Request Changes</button>
                            <button className="text-red-500/80 hover:text-red-400 transition-colors">Reject</button>
                            <button className="px-6 py-2.5 bg-green-600 text-white hover:bg-green-500 rounded-xl transition-all shadow-lg shadow-green-900/20 active:scale-95">Approve</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );

    const renderCalendarView = () => (
        <div className="flex flex-col w-full h-screen bg-[#0A0A0A] text-white overflow-hidden">
            <Sidebar isOpenState={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} onNavigate={(v) => { setView(v as ViewState); setIsSidebarOpen(false); }} />
            <header className="h-16 border-b border-neutral-800 flex items-center justify-between px-6">
                <div className="flex items-center gap-4">
                    <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-neutral-800 rounded-lg">
                        <Menu className="w-5 h-5 text-neutral-400" />
                    </button>
                    <h2 className="text-lg font-semibold">Calendar</h2>
                </div>
            </header>

            <main className="flex-1 p-10 overflow-y-auto">
                <div className="max-w-5xl mx-auto space-y-8">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-bold tracking-tighter">Content Calendar</h1>
                        <p className="text-neutral-500 text-lg">View scheduled and published posts.</p>
                    </div>

                    <div className="bg-[#111111] border border-neutral-800 rounded-3xl p-20 flex flex-col items-center justify-center text-center space-y-4 border-dashed">
                        <div className="w-16 h-16 bg-neutral-900 rounded-2xl flex items-center justify-center border border-neutral-800 mb-2">
                            <CalendarDays className="w-8 h-8 text-neutral-600" />
                        </div>
                        <p className="text-xl text-neutral-400 font-medium">Calendar functionality will be implemented here.</p>
                        <p className="text-neutral-600 max-w-sm leading-relaxed">This will show scheduled posts from Prisma, allowing you to manage your content timeline seamlessly.</p>
                    </div>
                </div>
            </main>
        </div>
    );

    const renderPostsView = () => (
        <div className="flex flex-col w-full h-screen bg-[#0A0A0A] text-white overflow-hidden">
            <Sidebar isOpenState={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} onNavigate={(v) => { setView(v as ViewState); setIsSidebarOpen(false); }} />
            <header className="h-16 border-b border-neutral-800 flex items-center justify-between px-6">
                <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-neutral-800 rounded-lg">
                    <Menu className="w-5 h-5 text-neutral-400" />
                </button>
            </header>

            <main className="flex-1 p-10 flex items-center justify-center">
                <h1 className="text-6xl font-black text-neutral-900 tracking-tighter uppercase select-none">Posts Page</h1>
            </main>
        </div>
    );

    const renderAnalyticsView = () => (
        <div className="flex flex-col w-full h-screen bg-[#0A0A0A] text-white overflow-hidden">
            <Sidebar isOpenState={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} onNavigate={(v) => { setView(v as ViewState); setIsSidebarOpen(false); }} />
            <header className="h-16 border-b border-neutral-800 flex items-center justify-between px-6">
                <div className="flex items-center gap-4">
                    <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-neutral-800 rounded-lg">
                        <Menu className="w-5 h-5 text-neutral-400" />
                    </button>
                    <h2 className="text-lg font-semibold">Analytics</h2>
                </div>
            </header>

            <main className="flex-1 p-10 overflow-y-auto">
                <div className="max-w-6xl mx-auto space-y-12">
                    <div className="space-y-2">
                        <h1 className="text-4xl font-bold tracking-tighter">Analytics</h1>
                        <p className="text-neutral-500 text-lg">Performance overview of your marketing efforts.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { label: "Total Posts", value: "4", icon: <FileText className="w-5 h-5" />, color: "text-blue-500" },
                            { label: "Posted (Last 30d)", value: "2", icon: <CheckCircle2 className="w-5 h-5" />, color: "text-green-500" },
                            { label: "Campaigns Active", value: "1", icon: <FolderKanban className="w-5 h-5" />, color: "text-purple-500" },
                            { label: "Posts In Review", value: "1", icon: <History className="w-5 h-5" />, color: "text-yellow-500" },
                        ].map((stat, i) => (
                            <div key={i} className="bg-[#111111] border border-neutral-800 p-6 rounded-2xl space-y-4 hover:border-neutral-700 transition-all group">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest">{stat.label}</span>
                                    <div className={cn("p-2 bg-neutral-900 rounded-lg", stat.color)}>{stat.icon}</div>
                                </div>
                                <div className="text-5xl font-bold tracking-tighter text-white group-hover:scale-105 transition-transform origin-left">
                                    {stat.value}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="h-64 bg-neutral-900/30 border border-neutral-800 rounded-3xl border-dashed flex items-center justify-center">
                        <p className="text-neutral-600 text-sm">Detailed performance charts will appear here.</p>
                    </div>
                </div>
            </main>
        </div>
    );

    const renderCampaignsView = () => (
        <div className="flex flex-col w-full h-screen bg-[#0A0A0A] text-white overflow-hidden">
            <Sidebar isOpenState={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} onNavigate={(v) => { setView(v as ViewState); setIsSidebarOpen(false); }} />
            <header className="h-16 border-b border-neutral-800 flex items-center justify-between px-6">
                <div className="flex items-center gap-4">
                    <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-neutral-800 rounded-lg">
                        <Menu className="w-5 h-5 text-neutral-400" />
                    </button>
                    <h2 className="text-lg font-semibold">Campaigns</h2>
                </div>
            </header>

            <main className="flex-1 p-10 flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-20 h-20 bg-neutral-900 rounded-3xl flex items-center justify-center border border-neutral-800">
                    <FolderKanban className="w-10 h-10 text-neutral-700" />
                </div>
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold">Campaigns Dashboard</h1>
                    <p className="text-neutral-500 text-lg max-w-sm">Manage and track all your active marketing campaigns in one place.</p>
                </div>
                <Button className="bg-white text-black hover:bg-neutral-200 rounded-xl px-10 h-12 font-bold">Create New Campaign</Button>
            </main>
        </div>
    );

    let content;
    switch (view) {
        case "video":
            content = renderVideoView();
            break;
        case "image":
            content = renderImageView();
            break;
        case "blog":
            content = renderBlogView();
            break;
        case "chat":
            content = renderLanding();
            break;
        case "campaigns":
            content = renderCampaignsView();
            break;
        case "review":
            content = renderReviewView();
            break;
        case "calendar":
            content = renderCalendarView();
            break;
        case "posts":
            content = renderPostsView();
            break;
        case "analytics":
            content = renderAnalyticsView();
            break;
        default:
            content = renderLanding();
    }

    return (
        <div className="w-full min-h-screen bg-[#0A0A0A] selection:bg-blue-500/30">
            {content}
        </div>
    );
}
