import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Music, Guitar, Piano, Search, Bell, User, Server, Folder } from "lucide-react";

interface NavigationHeaderProps {
  activeInstrument?: string;
}

export default function NavigationHeader({ activeInstrument }: NavigationHeaderProps) {
  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Navigation */}
          <div className="flex items-center space-x-8">
            <Link href="/">
              <div className="flex items-center space-x-3 cursor-pointer" data-testid="link-home">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Music className="text-primary-foreground text-sm" />
                </div>
                <span className="text-xl font-bold text-foreground">MusicMind</span>
              </div>
            </Link>
            
            {/* Main Navigation */}
            <nav className="hidden md:flex space-x-6">
              <Link href="/guitar">
                <Button 
                  variant={activeInstrument === "guitar" ? "default" : "ghost"}
                  className="flex items-center space-x-2"
                  data-testid="button-nav-guitar"
                >
                  <Guitar className="w-4 h-4" />
                  <span>Guitar</span>
                </Button>
              </Link>
              <Link href="/piano">
                <Button 
                  variant={activeInstrument === "piano" ? "default" : "ghost"}
                  className="flex items-center space-x-2"
                  data-testid="button-nav-piano"
                >
                  <Piano className="w-4 h-4" />
                  <span>Piano</span>
                </Button>
              </Link>
              <Link href="/banjo">
                <Button 
                  variant={activeInstrument === "banjo" ? "default" : "ghost"}
                  className="flex items-center space-x-2"
                  data-testid="button-nav-banjo"
                >
                  <Music className="w-4 h-4" />
                  <span>Banjo</span>
                </Button>
              </Link>
              <Link href="/melody">
                <Button 
                  variant={activeInstrument === "melody" ? "default" : "ghost"}
                  className="flex items-center space-x-2"
                  data-testid="button-nav-melody"
                >
                  <Music className="w-4 h-4" />
                  <span>Melody</span>
                </Button>
              </Link>
              <Link href="/collection">
                <Button 
                  variant="ghost"
                  className="flex items-center space-x-2"
                  data-testid="button-nav-collection"
                >
                  <Folder className="w-4 h-4" />
                  <span>Collection</span>
                </Button>
              </Link>
              <Link href="/nas">
                <Button 
                  variant="ghost"
                  className="flex items-center space-x-2"
                  data-testid="button-nav-nas"
                >
                  <Server className="w-4 h-4" />
                  <span>NAS</span>
                </Button>
              </Link>
            </nav>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" data-testid="button-search">
              <Search className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-notifications">
              <Bell className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-profile">
              <User className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
