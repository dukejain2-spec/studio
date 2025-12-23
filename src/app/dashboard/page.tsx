"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-start gap-4">
             <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>ME</AvatarFallback>
            </Avatar>
            <div className="w-full">
              <Textarea placeholder="What's on your mind?" className="mb-2" />
              <div className="flex justify-end">
                <Button>Post</Button>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="space-y-4">
        {posts.map(post => (
          <Card key={post.id}>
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
              <p className="whitespace-pre-wrap">{post.content}</p>
            </CardContent>
             <CardContent className="flex justify-between items-center text-muted-foreground">
                <Button variant="ghost" size="sm">Like ({post.likes})</Button>
                <Button variant="ghost" size="sm">Comment ({post.comments})</Button>
                <Button variant="ghost" size="sm">Share</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
