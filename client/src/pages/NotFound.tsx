import { Link } from "wouter";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <div className="text-center space-y-6 max-w-md">
        <div className="space-y-2">
          <p className="text-7xl font-bold text-primary/20">404</p>
          <h1 className="text-2xl font-bold text-foreground">页面未找到</h1>
          <p className="text-muted-foreground">
            您访问的页面不存在或已被移除。
          </p>
        </div>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-input bg-background hover:bg-accent text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            返回上一页
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium"
          >
            <Home className="h-4 w-4" />
            回到首页
          </Link>
        </div>
      </div>
    </div>
  );
}
