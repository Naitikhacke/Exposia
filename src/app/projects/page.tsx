"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Filter, MoreHorizontal, FileText, Clock, Eye, Heart } from "lucide-react";

export default function ProjectsPage() {
    return (
        <div className="container mx-auto px-4 py-8 max-w-6xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">My Projects</h1>
                    <p className="text-gray-400">Manage your drafts and published works.</p>
                </div>
                <Button className="bg-primary hover:bg-primary/90 text-black font-bold">
                    Create New Project
                </Button>
            </div>

            <Card className="bg-black/40 border-white/10 backdrop-blur-sm p-1">
                <Tabs defaultValue="published" className="w-full">
                    <div className="flex flex-col md:flex-row items-center justify-between p-4 gap-4 border-b border-white/5">
                        <TabsList className="bg-white/5 border border-white/10">
                            <TabsTrigger value="published" className="data-[state=active]:bg-primary data-[state=active]:text-black">
                                Published
                            </TabsTrigger>
                            <TabsTrigger value="drafts" className="data-[state=active]:bg-primary data-[state=active]:text-black">
                                Drafts
                            </TabsTrigger>
                            <TabsTrigger value="archived" className="data-[state=active]:bg-primary data-[state=active]:text-black">
                                Archived
                            </TabsTrigger>
                        </TabsList>

                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <div className="relative flex-1 md:w-64">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                                <Input
                                    placeholder="Search projects..."
                                    className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-primary/50"
                                />
                            </div>
                            <Button variant="outline" size="icon" className="border-white/10 text-gray-400 hover:text-white hover:bg-white/5">
                                <Filter className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>

                    <TabsContent value="published" className="p-4 m-0">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {/* Project Card 1 */}
                            <ProjectCard
                                title="Neon City Concepts"
                                image="https://images.unsplash.com/photo-1605218427306-0343d6123b0d?w=800&q=80"
                                date="Published 2 days ago"
                                views="1.2k"
                                likes="234"
                                status="Published"
                            />
                            {/* Project Card 2 */}
                            <ProjectCard
                                title="Abstract 3D Shapes"
                                image="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80"
                                date="Published 1 week ago"
                                views="856"
                                likes="142"
                                status="Published"
                            />
                            {/* Project Card 3 */}
                            <ProjectCard
                                title="Cyberpunk Character"
                                image="https://images.unsplash.com/photo-1614726365723-49cfaeb56961?w=800&q=80"
                                date="Published 2 weeks ago"
                                views="2.5k"
                                likes="567"
                                status="Published"
                            />
                        </div>
                    </TabsContent>

                    <TabsContent value="drafts" className="p-4 m-0">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {/* Draft Card 1 */}
                            <ProjectCard
                                title="Untitled Project"
                                image={null}
                                date="Edited 2 hours ago"
                                views="-"
                                likes="-"
                                status="Draft"
                            />
                            {/* Draft Card 2 */}
                            <ProjectCard
                                title="Portfolio Redesign"
                                image="https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80"
                                date="Edited yesterday"
                                views="-"
                                likes="-"
                                status="Draft"
                            />
                        </div>
                    </TabsContent>
                </Tabs>
            </Card>
        </div>
    );
}

function ProjectCard({ title, image, date, views, likes, status }: any) {
    return (
        <div className="group bg-black/60 border border-white/5 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300">
            <div className="aspect-video bg-white/5 relative overflow-hidden">
                {image ? (
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-600">
                        <FileText className="w-12 h-12 opacity-20" />
                    </div>
                )}
                <div className="absolute top-2 right-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8 bg-black/50 backdrop-blur-sm hover:bg-black/80 text-white rounded-full">
                        <MoreHorizontal className="w-4 h-4" />
                    </Button>
                </div>
                <div className="absolute top-2 left-2">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full backdrop-blur-sm ${status === 'Published' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                        {status}
                    </span>
                </div>
            </div>
            <div className="p-4">
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-primary transition-colors">{title}</h3>
                <div className="flex items-center text-xs text-gray-500 mb-4">
                    <Clock className="w-3 h-3 mr-1" />
                    {date}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            <span>{views}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Heart className="w-4 h-4" />
                            <span>{likes}</span>
                        </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10 -mr-2">
                        Edit
                    </Button>
                </div>
            </div>
        </div>
    );
}
