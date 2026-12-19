import { Avatar, AvatarFallback, AvatarImage } from "@/registry/sector23/ui/avatar";

export function AvatarDefault() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage
          src="https://images.unsplash.com/photo-1707912079134-becf5a3598e2?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          width="48"
          height="48"
        />
        <AvatarFallback delay={600}>LT</AvatarFallback>
      </Avatar>
      <Avatar>AB</Avatar>
    </div>
  );
}
