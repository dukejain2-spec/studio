"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, MessageCircle, Share2, Bookmark } from "lucide-react";

const posts = [
  {
    id: 1,
    author: {
      name: "John Doe",
      avatar: "https://github.com/shadcn.png",
      handle: "johndoe"
    },
    content: "Just attended a fascinating guest lecture on Quantum Computing! Mind-blowing stuff. 🤯 #IITD #Quantum",
    timestamp: "2h ago",
    likes: 25,
    comments: 5,
  },
    {
    id: 2,
    author: {
      name: "Jane Smith",
      avatar: "https://github.com/randomuser.png",
      handle: "janesmith"
    },
    content: "Anyone up for a game of frisbee at the sports complex this evening? Around 5 PM?",
    timestamp: "3h ago",
    likes: 12,
    comments: 8,
  },
];


export default function DashboardPage() {
  return (
    <div className="max-w-2xl mx-auto">
      {/* Post Creation Card */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-start gap-4">
             <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>ME</AvatarFallback>
            </Avatar>
            <div className="w-full">
              <Textarea placeholder="What's on your mind?" className="mb-2 bg-muted border-0 focus-visible:ring-1 focus-visible:ring-primary" />
              <div className="flex justify-end">
                <Button>Post</Button>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Posts Feed */}
      <div className="space-y-4">
        {posts.map(post => (
          <Card key={post.id} className="rounded-xl">
            <CardHeader>
              <div className="flex items-center gap-3">
                 <Avatar>
                    <AvatarImage src={post.author.avatar} alt={`@${post.author.handle}`} />
                    <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{post.author.name}</p>
                  <p className="text-sm text-muted-foreground">@{post.author.handle} · {post.timestamp}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap mb-4">{post.content}</p>
              {/* Placeholder for image/video */}
            </CardContent>
             <CardContent className="flex justify-between items-center text-muted-foreground pt-2">
                <div className="flex gap-4">
                    <Button variant="ghost" size="sm" className="flex items-center gap-2 hover:text-red-500">
                        <Heart size={18} />
                        <span>{post.likes}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="flex items-center gap-2 hover:text-primary">
                        <MessageCircle size={18} />
                        <span>{post.comments}</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="flex items-center gap-2 hover:text-primary">
                        <Share2 size={18} />
                    </Button>
                </div>
                 <Button variant="ghost" size="sm" className="flex items-center gap-2 hover:text-primary">
                    <Bookmark size={18} />
                </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
