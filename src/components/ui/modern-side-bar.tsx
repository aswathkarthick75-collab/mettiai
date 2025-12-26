"use client";
import React, { useState, useEffect } from 'react';
import {
    Home,
    User,
    Settings,
    LogOut,
    Menu,
    X,
    ChevronLeft,
    ChevronRight,
    BarChart3,
    FileText,
    Bell,
    Search,
    HelpCircle,
    FolderKanban,
    CheckCircle2,
    CalendarDays
} from 'lucide-react';

interface NavigationItem {
    id: string;
    name: string;
    icon: React.ComponentType<{ className?: string }>;
    href: string;
    badge?: string;
}

interface SidebarProps {
    className?: string;
    onClose?: () => void;
    onNavigate?: (view: string) => void;
    isOpenState?: boolean;
}

// Updated navigation items - based on user provided images
const navigationItems: NavigationItem[] = [
    { id: "landing", name: "Dashboard", icon: Home, href: "/dashboard" },
    { id: "campaigns", name: "Campaigns", icon: FolderKanban, href: "/campaigns" },
    { id: "review", name: "Review", icon: CheckCircle2, href: "/review", badge: "2" },
    { id: "calendar", name: "Calendar", icon: CalendarDays, href: "/calendar" },
    { id: "posts", name: "Posts", icon: FileText, href: "/posts" },
    { id: "analytics", name: "Analytics", icon: BarChart3, href: "/analytics" },
    { id: "profile", name: "Profile", icon: User, href: "/profile" },
    { id: "settings", name: "Settings", icon: Settings, href: "/settings" },
];

export function Sidebar({ className = "", onClose, onNavigate, isOpenState }: SidebarProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [activeItem, setActiveItem] = useState("dashboard");

    // Sync with prop if provided
    useEffect(() => {
        if (isOpenState !== undefined) {
            setIsOpen(isOpenState);
        }
    }, [isOpenState]);

    const toggleSidebar = () => {
        const newState = !isOpen;
        setIsOpen(newState);
        if (!newState && onClose) onClose();
    };
    const toggleCollapse = () => setIsCollapsed(!isCollapsed);

    const handleItemClick = (itemId: string) => {
        setActiveItem(itemId);
        if (onNavigate) onNavigate(itemId);
        if (window.innerWidth < 768) {
            setIsOpen(false);
            if (onClose) onClose();
        }
    };

    return (
        <>
            {/* Mobile hamburger button - The user asked for an icon in the top left corner, 
          the sidebar already has one but we'll make sure it works with the external state if needed */}
            {!isOpen && (
                <button
                    onClick={toggleSidebar}
                    className="fixed top-6 left-6 z-50 p-3 rounded-lg bg-white/10 backdrop-blur-md shadow-md border border-white/10 hover:bg-white/20 transition-all duration-200"
                    aria-label="Toggle sidebar"
                >
                    <Menu className="h-5 w-5 text-white" />
                </button>
            )}

            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden transition-opacity duration-300"
                    onClick={toggleSidebar}
                />
            )}

            {/* Sidebar */}
            <div
                className={`
          fixed top-0 left-0 h-full bg-neutral-950 border-r border-neutral-800 z-50 transition-all duration-300 ease-in-out flex flex-col
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          ${isCollapsed ? "w-28" : "w-72"}
          ${className}
        `}
            >
                {/* Header with logo and collapse button */}
                <div className="flex items-center justify-between p-5 border-b border-neutral-800 bg-neutral-900/40">
                    {!isCollapsed && (
                        <div className="flex items-center space-x-2.5">
                            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center shadow-sm">
                                <span className="text-white font-bold text-base">A</span>
                            </div>
                            <div className="flex flex-col text-white">
                                <span className="font-semibold text-base">Acme Corp</span>
                                <span className="text-xs text-neutral-400">Enterprise Dashboard</span>
                            </div>
                        </div>
                    )}

                    {isCollapsed && (
                        <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center mx-auto shadow-sm">
                            <span className="text-white font-bold text-base">A</span>
                        </div>
                    )}

                    {/* Desktop/Mobile close/collapse button */}
                    <div className="flex items-center gap-1">
                        <button
                            onClick={toggleCollapse}
                            className="hidden md:flex p-1.5 rounded-md hover:bg-neutral-800 transition-all duration-200"
                            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                        >
                            {isCollapsed ? (
                                <ChevronRight className="h-4 w-4 text-neutral-400" />
                            ) : (
                                <ChevronLeft className="h-4 w-4 text-neutral-400" />
                            )}
                        </button>
                        <button
                            onClick={toggleSidebar}
                            className="flex p-1.5 rounded-md hover:bg-neutral-800 transition-all duration-200"
                        >
                            <X className="h-4 w-4 text-neutral-400" />
                        </button>
                    </div>
                </div>

                {/* Search Bar */}
                {!isCollapsed && (
                    <div className="px-4 py-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-neutral-500" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full pl-9 pr-4 py-2 bg-neutral-900 border border-neutral-800 rounded-md text-sm text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            />
                        </div>
                    </div>
                )}

                {/* Navigation */}
                <nav className="flex-1 px-3 py-2 overflow-y-auto">
                    <ul className="space-y-0.5">
                        {navigationItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeItem === item.id;

                            return (
                                <li key={item.id}>
                                    <button
                                        onClick={() => handleItemClick(item.id)}
                                        className={`
                      w-full flex items-center space-x-2.5 px-3 py-2.5 rounded-md text-left transition-all duration-200 group relative
                      ${isActive
                                                ? "bg-blue-600/10 text-blue-400"
                                                : "text-neutral-400 hover:bg-neutral-900 hover:text-white"
                                            }
                      ${isCollapsed ? "justify-center px-2" : ""}
                    `}
                                        title={isCollapsed ? item.name : undefined}
                                    >
                                        <div className="flex items-center justify-center min-w-[24px]">
                                            <Icon
                                                className={`
                          h-4.5 w-4.5 flex-shrink-0
                          ${isActive
                                                        ? "text-blue-500"
                                                        : "text-neutral-500 group-hover:text-neutral-300"
                                                    }
                        `}
                                            />
                                        </div>

                                        {!isCollapsed && (
                                            <div className="flex items-center justify-between w-full">
                                                <span className={`text-sm ${isActive ? "font-medium" : "font-normal"}`}>{item.name}</span>
                                                {item.badge && (
                                                    <span className={`
                            px-1.5 py-0.5 text-xs font-medium rounded-full
                            ${isActive
                                                            ? "bg-blue-900/40 text-blue-300"
                                                            : "bg-neutral-800 text-neutral-400"
                                                        }
                          `}>
                                                        {item.badge}
                                                    </span>
                                                )}
                                            </div>
                                        )}

                                        {/* Badge for collapsed state */}
                                        {isCollapsed && item.badge && (
                                            <div className="absolute top-1 right-1 w-4 h-4 flex items-center justify-center rounded-full bg-blue-600 border border-neutral-950">
                                                <span className="text-[10px] font-medium text-white">
                                                    {parseInt(item.badge) > 9 ? '9+' : item.badge}
                                                </span>
                                            </div>
                                        )}

                                        {/* Tooltip for collapsed state */}
                                        {isCollapsed && (
                                            <div className="absolute left-full ml-2 px-2 py-1 bg-neutral-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                                                {item.name}
                                                {item.badge && (
                                                    <span className="ml-1.5 px-1 py-0.5 bg-neutral-700 rounded-full text-[10px]">
                                                        {item.badge}
                                                    </span>
                                                )}
                                                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-1.5 h-1.5 bg-neutral-800 rotate-45" />
                                            </div>
                                        )}
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Bottom section with profile and logout */}
                <div className="mt-auto border-t border-neutral-800">
                    {/* Profile Section */}
                    <div className={`border-b border-neutral-800 bg-neutral-900/20 ${isCollapsed ? 'py-3 px-2' : 'p-3'}`}>
                        {!isCollapsed ? (
                            <div className="flex items-center px-3 py-2 rounded-md bg-neutral-900 hover:bg-neutral-800 transition-colors duration-200">
                                <div className="w-8 h-8 bg-neutral-700 rounded-full flex items-center justify-center overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop" alt="User" className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 min-w-0 ml-2.5">
                                    <p className="text-sm font-medium text-white truncate">John Doe</p>
                                    <p className="text-xs text-neutral-500 truncate">Senior Administrator</p>
                                </div>
                                <div className="w-2 h-2 bg-green-500 rounded-full ml-2" title="Online" />
                            </div>
                        ) : (
                            <div className="flex justify-center">
                                <div className="relative">
                                    <div className="w-9 h-9 bg-neutral-700 rounded-full flex items-center justify-center overflow-hidden">
                                        <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop" alt="User" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-neutral-950" />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Logout Button */}
                    <div className="p-3">
                        <button
                            onClick={() => handleItemClick("logout")}
                            className={`
                w-full flex items-center rounded-md text-left transition-all duration-200 group relative
                text-red-400 hover:bg-red-900/20 hover:text-red-300
                ${isCollapsed ? "justify-center p-2.5" : "space-x-2.5 px-3 py-2.5"}
              `}
                            title={isCollapsed ? "Logout" : undefined}
                        >
                            <div className="flex items-center justify-center min-w-[24px]">
                                <LogOut className="h-4.5 w-4.5 flex-shrink-0 text-red-500 group-hover:text-red-400" />
                            </div>

                            {!isCollapsed && (
                                <span className="text-sm">Logout</span>
                            )}

                            {/* Tooltip for collapsed state */}
                            {isCollapsed && (
                                <div className="absolute left-full ml-2 px-2 py-1 bg-neutral-800 text-white text-xs rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
                                    Logout
                                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-1.5 h-1.5 bg-neutral-800 rotate-45" />
                                </div>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

export const SidebarDemo = () => {
    return (
        <div className="flex h-screen w-screen bg-black">
            <Sidebar />
            <div className="flex-1 p-8 text-white">
                <h1 className="text-2xl font-bold">Content Area</h1>
                <p className="text-neutral-400 mt-2">Adjusted for dark mode and premium look.</p>
            </div>
        </div>
    );
};
