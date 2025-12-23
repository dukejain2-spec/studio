import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold text-primary">Welcome to IITD Social!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground">
            You have successfully logged in. This is your dashboard.
          </p>
          <p className="text-center text-muted-foreground mt-4">
            From here, you can start building out the features of your application.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
