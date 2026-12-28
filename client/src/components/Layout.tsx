import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  FileText,
  Wrench,
  Globe2,
  Users,
  FlaskConical,
  Info,
  Menu,
  X,
  GraduationCap,
  ChevronRight,
  Moon,
  Sun,
  Settings as SettingsIcon,
  LayoutDashboard,
  Bot,
} from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const navItems = [
  { path: "/", label: "首页", icon: GraduationCap },
  { path: "/dashboard", label: "我的看板", icon: LayoutDashboard },
  { path: "/courses", label: "培训课程", icon: BookOpen },
  { path: "/policy", label: "政策研究", icon: FileText },
  { path: "/tools", label: "AI工具库", icon: Wrench },
  { path: "/assistants", label: "AI智能体", icon: Bot },
  { path: "/international", label: "国际视野", icon: Globe2 },
  { path: "/community", label: "教师社区", icon: Users },
  { path: "/research", label: "学术研究", icon: FlaskConical },
  { path: "/about", label: "关于项目", icon: Info },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();

  // 路由变化时关闭移动菜单
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  // ESC 关闭移动菜单
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="返回首页">
              <div className="w-9 h-9 rounded-lg gradient-ocean flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <span className="font-display font-bold text-[15px] text-foreground leading-tight block">
                  AI教育公平平台
                </span>
                <span className="text-[10px] text-muted-foreground leading-tight block">
                  民族地区教师AI素养培训
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="主导航">
              {navItems.slice(1).map((item) => {
                const isActive = location === item.path;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`px-2 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-1">
              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-accent transition-colors"
                aria-label={theme === "dark" ? "切换到浅色模式" : "切换到深色模式"}
                title={theme === "dark" ? "浅色模式" : "深色模式"}
              >
                {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Settings */}
              <Link
                href="/settings"
                className="hidden sm:inline-flex p-2 rounded-lg hover:bg-accent transition-colors"
                aria-label="设置"
                title="设置"
              >
                <SettingsIcon className="w-5 h-5" />
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-accent transition-colors"
                aria-label={mobileMenuOpen ? "关闭菜单" : "打开菜单"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.2 }}
              className="lg:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl overflow-hidden"
            >
              <nav className="container py-3 space-y-1" aria-label="移动端导航">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location === item.path;
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:text-foreground hover:bg-accent"
                      }`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                      <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-40" />
                    </Link>
                  );
                })}
                <Link
                  href="/settings"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    location === "/settings"
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}
                >
                  <SettingsIcon className="w-4 h-4" />
                  设置
                  <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-40" />
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1" id="main-content">
        {reducedMotion ? (
          <div key={location}>{children}</div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={location}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-white/80 dark:bg-card dark:border-t dark:border-border">
        <div className="container py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <GraduationCap className="w-4.5 h-4.5 text-white" />
                </div>
                <span className="font-display font-bold text-white">AI教育公平平台</span>
              </div>
              <p className="text-sm text-white/60 leading-relaxed">
                中央民族大学大学生创新创业训练计划项目，致力于民族地区教师人工智能素养培训课程开发与边疆校落地验证。
              </p>
            </div>

            <div>
              <h4 className="font-display font-semibold text-white mb-4 text-sm">平台导航</h4>
              <ul className="space-y-2">
                {navItems.slice(1, 5).map((item) => (
                  <li key={item.path}>
                    <Link href={item.path} className="text-sm text-white/50 hover:text-white transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display font-semibold text-white mb-4 text-sm">资源链接</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://www.smartedu.cn/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    国家智慧教育平台
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.unesco.org/en/digital-education"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    UNESCO数字教育
                  </a>
                </li>
                <li>
                  <a
                    href="http://www.moe.gov.cn/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/50 hover:text-white transition-colors"
                  >
                    中华人民共和国教育部
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-semibold text-white mb-4 text-sm">联系我们</h4>
              <ul className="space-y-2 text-sm text-white/50">
                <li>中央民族大学教育学院</li>
                <li>项目负责人：解嘉怡</li>
                <li>指导教师：魏顺平老师</li>
                <li>北京市海淀区中关村南大街27号</li>
              </ul>
            </div>
          </div>

          <div className="section-divider mt-8 mb-6 opacity-20" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
            <p>&copy; 2025 中央民族大学 大学生创新创业训练计划项目</p>
            <p>本平台为大创项目阶段成果</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
