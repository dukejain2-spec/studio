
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
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const handleLogout = () => {
    // TODO: Implement actual logout logic
    router.push('/');
  };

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
            <SidebarMenuItem>
              <SidebarMenuButton href="/dashboard" isActive>
                <Home />
                Home
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="#">
                <User />
                Profile
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton href="#">
                <Calendar />
                Events
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>

          <div className="p-4 mt-auto">
            <Button onClick={handleLogout} className="w-full justify-start gap-2">
              <LogOut />
              Logout
            </Button>
          </div>
        </SidebarContent>
        <SidebarInset>
          <div className="p-4 flex justify-between items-center">
            <div className="md:hidden">
              <SidebarTrigger />
            </div>
            <div className="flex-1 max-w-md mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-10" />
              </div>
            </div>
            <Button variant="ghost" size="icon">
              <Settings />
            </Button>
          </div>
          <main className="p-4">{children}</main>
        </SidebarInset>
      </Sidebar>
    </SidebarProvider>
  );
}
