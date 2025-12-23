
'use client';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Home,
  User,
  Calendar,
  Search,
  LogOut,
  Settings,
  MessageSquare,
  Users,
  Building,
  PenSquare,
  BookOpen,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    // TODO: Implement actual logout logic
    router.push('/');
  };

  const menuItems = [
    { href: '/dashboard', icon: Home, label: 'Home' },
    { href: '/threads', icon: BookOpen, label: 'Threads' },
    { href: '/messages', icon: MessageSquare, label: 'Messages' },
    { href: '/house', icon: Building, label: 'House' },
    { href: '/clubs', icon: Users, label: 'Clubs' },
    { href: '/calendar', icon: Calendar, label: 'Calendar' },
    { href: '/profile', icon: User, label: 'Profile' },
    { href: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent className="flex flex-col">
          <div className="p-4 flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-semibold">User Name</span>
              <span className="text-sm text-muted-foreground">
                user@iitd.ac.in
              </span>
            </div>
          </div>

          <SidebarMenu className="flex-1 px-4">
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton href={item.href} isActive={pathname === item.href}>
                  <item.icon />
                  {item.label}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>

          <div className="p-4 mt-auto">
            <Button onClick={handleLogout} className="w-full justify-start gap-2">
              <LogOut />
              Logout
            </Button>
          </div>
        </SidebarContent>
        <SidebarInset>
          <div className="p-4 flex justify-between items-center border-b">
            <div className="md:hidden">
              <SidebarTrigger />
            </div>
             <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => router.push('/create')}>
                    <PenSquare />
                </Button>
            </div>
            <div className="flex-1 max-w-md mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search IITD Social..." className="pl-10" onClick={() => router.push('/search')} />
              </div>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => router.push('/settings')}>
                    <Settings />
                </Button>
            </div>
          </div>
          <main className="p-4">{children}</main>
        </SidebarInset>
      </Sidebar>
    </SidebarProvider>
  );
}
