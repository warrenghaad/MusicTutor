import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ObjectUploader } from "./ObjectUploader";
import { Music, Folder, Search, Filter, Play, Heart, Clock, Calendar, Server, Link } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Link as RouterLink } from "wouter";

interface MusicFile {
  id: string;
  name: string;
  artist?: string;
  album?: string;
  genre?: string;
  duration?: string;
  uploadDate: string;
  path: string;
}

interface SpotifyTrack {
  id: string;
  name: string;
  artist: string;
  album: string;
  duration: number;
  playedAt: string;
  popularity: number;
  energy?: number;
  danceability?: number;
  valence?: number;
}

export default function MusicCollectionManager() {
  const [uploadedFiles, setUploadedFiles] = useState<MusicFile[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [currentlyListening, setCurrentlyListening] = useState<SpotifyTrack | null>(null);
  const [recentTracks, setRecentTracks] = useState<SpotifyTrack[]>([]);
  const [isConnectedToSpotify, setIsConnectedToSpotify] = useState(false);

  // Fetch NAS devices and music files
  const { data: nasDevices = [] } = useQuery({
    queryKey: ["/api/nas-devices"],
  });

  const { data: nasMusicFiles = [] } = useQuery({
    queryKey: ["/api/nas-music-files"],
  });

  // Mock Spotify data for demonstration
  useEffect(() => {
    // Simulate current listening data
    setCurrentlyListening({
      id: "1",
      name: "Mad World",
      artist: "Gary Jules",
      album: "Trading Snakeoil for Wolftickets",
      duration: 243,
      playedAt: new Date().toISOString(),
      popularity: 76,
      energy: 0.2,
      valence: 0.1
    });

    // Simulate recent tracks with introspective/therapeutic music
    setRecentTracks([
      {
        id: "2",
        name: "Black Hole Sun",
        artist: "Soundgarden",
        album: "Superunknown",
        duration: 317,
        playedAt: new Date(Date.now() - 3600000).toISOString(),
        popularity: 82,
        energy: 0.7,
        valence: 0.3
      },
      {
        id: "3",
        name: "Hurt",
        artist: "Johnny Cash",
        album: "American IV: The Man Comes Around",
        duration: 218,
        playedAt: new Date(Date.now() - 7200000).toISOString(),
        popularity: 78,
        energy: 0.3,
        valence: 0.2
      },
      {
        id: "4",
        name: "The Sound of Silence",
        artist: "Simon & Garfunkel",
        album: "Sounds of Silence",
        duration: 204,
        playedAt: new Date(Date.now() - 10800000).toISOString(),
        popularity: 84,
        energy: 0.3,
        valence: 0.2
      }
    ]);
  }, []);

  const handleFileUpload = async () => {
    return {
      method: "PUT" as const,
      url: "/api/objects/upload"
    };
  };

  const handleUploadComplete = (result: { successful: Array<{ uploadURL: string; name: string }> }) => {
    const newFiles: MusicFile[] = result.successful.map((file, index) => ({
      id: Date.now() + index.toString(),
      name: file.name,
      uploadDate: new Date().toISOString(),
      path: file.uploadURL
    }));
    
    setUploadedFiles(prev => [...prev, ...newFiles]);
  };

  const connectSpotify = async () => {
    // In a real implementation, this would initiate OAuth flow
    setIsConnectedToSpotify(true);
  };

  const filteredFiles = uploadedFiles.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         file.artist?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         file.album?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = !selectedGenre || file.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  const filteredNasFiles = (nasMusicFiles as any[] || []).filter((file: any) => {
    const matchesSearch = (file.title || file.fileName).toLowerCase().includes(searchQuery.toLowerCase()) ||
                         file.artist?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         file.album?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = !selectedGenre || file.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getEmotionalIndicator = (track: SpotifyTrack) => {
    if (track.valence && track.energy) {
      if (track.valence < 0.3 && track.energy < 0.5) return "Melancholic";
      if (track.valence < 0.4 && track.energy > 0.6) return "Intense";
      if (track.valence > 0.7 && track.energy > 0.7) return "Energetic";
      if (track.valence > 0.6 && track.energy < 0.5) return "Peaceful";
    }
    return "Reflective";
  };

  return (
    <div className="space-y-6">
      {/* Current Listening (Spotify) */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Music className="w-6 h-6 text-green-500" />
              <span>Currently Listening</span>
            </div>
            {!isConnectedToSpotify && (
              <Button onClick={connectSpotify} size="sm" data-testid="button-connect-spotify">
                Connect Spotify
              </Button>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isConnectedToSpotify && currentlyListening ? (
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Play className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{currentlyListening.name}</h3>
                <p className="text-muted-foreground">{currentlyListening.artist} • {currentlyListening.album}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <Badge variant="outline">
                    {getEmotionalIndicator(currentlyListening)}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    {formatDuration(currentlyListening.duration)}
                  </span>
                </div>
              </div>
              <Button size="sm" variant="outline" data-testid="button-practice-current">
                Practice This
              </Button>
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Music className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Connect Spotify to see what you're currently listening to</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Listening History */}
      {isConnectedToSpotify && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="w-6 h-6 text-primary" />
              <span>Recent Listening</span>
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Songs that might inspire your practice today
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTracks.map((track) => (
                <div key={track.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded flex items-center justify-center">
                      <Music className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium">{track.name}</h4>
                      <p className="text-sm text-muted-foreground">{track.artist}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge variant="secondary">
                      {getEmotionalIndicator(track)}
                    </Badge>
                    <Button size="sm" variant="outline" data-testid={`button-practice-${track.id}`}>
                      Learn
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* NAS Integration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Server className="w-6 h-6 text-primary" />
              <span>NAS Music Collection</span>
            </div>
            <RouterLink href="/nas">
              <Button variant="outline" size="sm" data-testid="button-configure-nas">
                <Link className="w-4 h-4 mr-2" />
                Configure NAS
              </Button>
            </RouterLink>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Access your music collection directly from your Network Attached Storage devices
          </p>
        </CardHeader>
        <CardContent>
          {(nasDevices as any[] || []).length === 0 ? (
            <div className="text-center py-6">
              <Server className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground mb-4">No NAS devices configured</p>
              <RouterLink href="/nas">
                <Button data-testid="button-setup-nas">
                  <Server className="w-4 h-4 mr-2" />
                  Set Up NAS
                </Button>
              </RouterLink>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{(nasDevices as any[] || []).length} NAS device(s) configured</p>
                  <p className="text-sm text-muted-foreground">{(nasMusicFiles as any[] || []).length} music files available</p>
                </div>
                <RouterLink href="/nas">
                  <Button variant="outline" size="sm" data-testid="button-manage-nas">
                    Manage
                  </Button>
                </RouterLink>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Upload Music Collection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Folder className="w-6 h-6 text-primary" />
            <span>Your Music Collection</span>
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Upload your music files to organize and practice with them
          </p>
        </CardHeader>
        <CardContent>
          <ObjectUploader
            onGetUploadParameters={handleFileUpload}
            onComplete={handleUploadComplete}
            maxNumberOfFiles={50}
            acceptedFileTypes={[".mp3", ".wav", ".flac", ".m4a", ".aac", ".ogg"]}
          >
            <div className="flex items-center space-x-2">
              <Folder className="w-4 h-4" />
              <span>Upload Music Files</span>
            </div>
          </ObjectUploader>
        </CardContent>
      </Card>

      {/* Collection Browser */}
      {(uploadedFiles.length > 0 || filteredNasFiles.length > 0) && (
        <Card>
          <CardHeader>
            <CardTitle>Browse Collection</CardTitle>
            <div className="flex space-x-4 mt-4">
              <div className="flex-1">
                <Input
                  placeholder="Search songs, artists, albums..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full"
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {/* Local uploaded files */}
              {filteredFiles.map((file) => (
                <div key={file.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded flex items-center justify-center">
                      <Music className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium">{file.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {file.artist && `${file.artist} • `}
                        <span className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          {new Date(file.uploadDate).toLocaleDateString()}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" data-testid={`button-analyze-${file.id}`}>
                      Analyze
                    </Button>
                    <Button size="sm" data-testid={`button-practice-file-${file.id}`}>
                      Practice
                    </Button>
                  </div>
                </div>
              ))}
              
              {/* NAS music files */}
              {filteredNasFiles.map((file: any) => (
                <div key={file.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded flex items-center justify-center">
                      <Server className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium">{file.title || file.fileName}</h4>
                      <p className="text-sm text-muted-foreground">
                        {file.artist && `${file.artist} • `}
                        <span className="flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          From NAS • {file.fileFormat?.toUpperCase()}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" data-testid={`button-analyze-nas-${file.id}`}>
                      Analyze
                    </Button>
                    <Button size="sm" data-testid={`button-practice-nas-${file.id}`}>
                      Practice
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}