import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { 
  Server, 
  Wifi, 
  WifiOff, 
  Plus, 
  Settings, 
  Music, 
  FolderOpen, 
  Trash2,
  CheckCircle,
  AlertCircle,
  Loader2,
  HardDrive
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface NasDevice {
  id: string;
  userId: string;
  name: string;
  hostname: string;
  port: number;
  protocol: string;
  username?: string;
  password?: string;
  domain?: string;
  shareName?: string;
  musicPath?: string;
  isActive: boolean;
  lastConnected?: string;
  createdAt: string;
}

interface NasMusicFile {
  id: string;
  nasDeviceId: string;
  filePath: string;
  fileName: string;
  fileSize?: number;
  title?: string;
  artist?: string;
  album?: string;
  genre?: string;
  duration?: number;
  fileFormat?: string;
  lastModified?: string;
  isAvailable: boolean;
}

interface NasFile {
  name: string;
  path: string;
  size: number;
  isDirectory: boolean;
  lastModified: string;
}

export default function NasConfiguration() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAddingDevice, setIsAddingDevice] = useState(false);
  const [browsingDevice, setBrowsingDevice] = useState<string | null>(null);
  const [currentPath, setCurrentPath] = useState("");
  const [scanningDevice, setScanningDevice] = useState<string | null>(null);

  // Fetch NAS devices
  const { data: nasDevices = [], isLoading: loadingDevices } = useQuery({
    queryKey: ["/api/nas-devices"],
  });

  // Fetch NAS files
  const { data: nasFiles = [] } = useQuery({
    queryKey: ["/api/nas-music-files"],
  });

  // Fetch directory contents when browsing
  const { data: directoryContents = [], isLoading: loadingDirectory } = useQuery({
    queryKey: ["/api/nas-devices", browsingDevice, "browse", currentPath],
    enabled: !!browsingDevice,
    queryFn: () => fetch(`/api/nas-devices/${browsingDevice}/browse?path=${encodeURIComponent(currentPath)}`).then(r => r.json()),
  });

  // Add NAS device mutation
  const addDeviceMutation = useMutation({
    mutationFn: (deviceData: any) => apiRequest("/api/nas-devices", deviceData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/nas-devices"] });
      setIsAddingDevice(false);
      toast({
        title: "Success",
        description: "NAS device added successfully!",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to add NAS device",
        variant: "destructive",
      });
    },
  });

  // Connect/disconnect mutations
  const connectMutation = useMutation({
    mutationFn: (deviceId: string) => fetch(`/api/nas-devices/${deviceId}/connect`, { method: "POST" }).then(r => r.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/nas-devices"] });
      toast({
        title: "Connected",
        description: "Successfully connected to NAS device",
      });
    },
    onError: () => {
      toast({
        title: "Connection Failed",
        description: "Could not connect to NAS device",
        variant: "destructive",
      });
    },
  });

  const disconnectMutation = useMutation({
    mutationFn: (deviceId: string) => fetch(`/api/nas-devices/${deviceId}/disconnect`, { method: "POST" }).then(r => r.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/nas-devices"] });
      toast({
        title: "Disconnected",
        description: "Disconnected from NAS device",
      });
    },
  });

  // Scan music files mutation
  const scanMutation = useMutation({
    mutationFn: ({ deviceId, path }: { deviceId: string; path?: string }) => 
      fetch(`/api/nas-devices/${deviceId}/scan`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path }) }).then(r => r.json()),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/nas-music-files"] });
      setScanningDevice(null);
      toast({
        title: "Scan Complete",
        description: `Found ${(data as any)?.scanned || 0} music files`,
      });
    },
    onError: () => {
      setScanningDevice(null);
      toast({
        title: "Scan Failed",
        description: "Could not scan music files",
        variant: "destructive",
      });
    },
  });

  const handleAddDevice = (formData: FormData) => {
    const deviceData = {
      name: formData.get("name") as string,
      hostname: formData.get("hostname") as string,
      port: parseInt(formData.get("port") as string) || 445,
      protocol: formData.get("protocol") as string,
      username: formData.get("username") as string || undefined,
      password: formData.get("password") as string || undefined,
      domain: formData.get("domain") as string || undefined,
      shareName: formData.get("shareName") as string,
      musicPath: formData.get("musicPath") as string || undefined,
      isActive: true,
    };

    addDeviceMutation.mutate(deviceData);
  };

  const handleScanDevice = (deviceId: string, path?: string) => {
    setScanningDevice(deviceId);
    scanMutation.mutate({ deviceId, path });
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return "Unknown";
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return "Unknown";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">NAS Configuration</h2>
          <p className="text-muted-foreground">
            Connect to your Network Attached Storage devices to access your music collection
          </p>
        </div>
        <Dialog open={isAddingDevice} onOpenChange={setIsAddingDevice}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-nas">
              <Plus className="w-4 h-4 mr-2" />
              Add NAS Device
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add NAS Device</DialogTitle>
              <DialogDescription>
                Configure your NAS device to access your music collection
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault();
              handleAddDevice(new FormData(e.target as HTMLFormElement));
            }} className="space-y-4">
              <div>
                <Label htmlFor="name">Device Name</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="My Music NAS"
                  required
                  data-testid="input-nas-name"
                />
              </div>
              
              <div>
                <Label htmlFor="hostname">Hostname/IP Address</Label>
                <Input
                  id="hostname"
                  name="hostname"
                  placeholder="192.168.1.100 or nas.local"
                  required
                  data-testid="input-nas-hostname"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="protocol">Protocol</Label>
                  <Select name="protocol" defaultValue="smb" required>
                    <SelectTrigger data-testid="select-nas-protocol">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="smb">SMB/CIFS</SelectItem>
                      <SelectItem value="nfs">NFS</SelectItem>
                      <SelectItem value="ftp">FTP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="port">Port</Label>
                  <Input
                    id="port"
                    name="port"
                    type="number"
                    placeholder="445"
                    defaultValue="445"
                    data-testid="input-nas-port"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="shareName">Share Name</Label>
                <Input
                  id="shareName"
                  name="shareName"
                  placeholder="music or shared"
                  required
                  data-testid="input-nas-share"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    name="username"
                    placeholder="Optional"
                    data-testid="input-nas-username"
                  />
                </div>
                
                <div>
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Optional"
                    data-testid="input-nas-password"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="musicPath">Music Path</Label>
                <Input
                  id="musicPath"
                  name="musicPath"
                  placeholder="Music or path/to/music (optional)"
                  data-testid="input-nas-music-path"
                />
              </div>

              <div>
                <Label htmlFor="domain">Domain</Label>
                <Input
                  id="domain"
                  name="domain"
                  placeholder="WORKGROUP (optional)"
                  defaultValue="WORKGROUP"
                  data-testid="input-nas-domain"
                />
              </div>
              
              <div className="flex gap-2">
                <Button 
                  type="submit" 
                  disabled={addDeviceMutation.isPending}
                  data-testid="button-save-nas"
                >
                  {addDeviceMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Add Device
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsAddingDevice(false)}
                  data-testid="button-cancel-nas"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* NAS Devices */}
      <div className="grid gap-4">
        {loadingDevices ? (
          <Card>
            <CardContent className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin mr-2" />
              Loading NAS devices...
            </CardContent>
          </Card>
        ) : nasDevices.length === 0 ? (
          <Card>
            <CardContent className="text-center py-8">
              <HardDrive className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No NAS Devices</h3>
              <p className="text-muted-foreground mb-4">
                Add your first NAS device to start accessing your music collection
              </p>
              <Button onClick={() => setIsAddingDevice(true)} data-testid="button-add-first-nas">
                <Plus className="w-4 h-4 mr-2" />
                Add NAS Device
              </Button>
            </CardContent>
          </Card>
        ) : (
          nasDevices.map((device: NasDevice) => (
            <Card key={device.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Server className="w-6 h-6 text-primary" />
                    <div>
                      <CardTitle className="text-lg">{device.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {device.hostname}:{device.port} ({device.protocol?.toUpperCase()})
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={device.isActive ? "default" : "secondary"}>
                      {device.isActive ? "Active" : "Inactive"}
                    </Badge>
                    {device.lastConnected && (
                      <Badge variant="outline">
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Connected
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    onClick={() => connectMutation.mutate(device.id)}
                    disabled={connectMutation.isPending}
                    data-testid={`button-connect-${device.id}`}
                  >
                    <Wifi className="w-4 h-4 mr-2" />
                    Connect
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => disconnectMutation.mutate(device.id)}
                    disabled={disconnectMutation.isPending}
                    data-testid={`button-disconnect-${device.id}`}
                  >
                    <WifiOff className="w-4 h-4 mr-2" />
                    Disconnect
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setBrowsingDevice(browsingDevice === device.id ? null : device.id)}
                    data-testid={`button-browse-${device.id}`}
                  >
                    <FolderOpen className="w-4 h-4 mr-2" />
                    Browse
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleScanDevice(device.id)}
                    disabled={scanningDevice === device.id}
                    data-testid={`button-scan-${device.id}`}
                  >
                    {scanningDevice === device.id ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Music className="w-4 h-4 mr-2" />
                    )}
                    Scan Music
                  </Button>
                </div>

                {/* File Browser */}
                {browsingDevice === device.id && (
                  <div className="mt-4 p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">Browse Files</h4>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setCurrentPath("")}
                        data-testid={`button-root-${device.id}`}
                      >
                        Root
                      </Button>
                    </div>
                    
                    {currentPath && (
                      <p className="text-sm text-muted-foreground mb-2">
                        Current path: /{currentPath}
                      </p>
                    )}
                    
                    {loadingDirectory ? (
                      <div className="flex items-center justify-center py-4">
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Loading directory...
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {currentPath && (
                          <button
                            className="flex items-center w-full p-2 text-left hover:bg-muted rounded"
                            onClick={() => {
                              const parentPath = currentPath.split("/").slice(0, -1).join("/");
                              setCurrentPath(parentPath);
                            }}
                            data-testid={`button-parent-dir-${device.id}`}
                          >
                            <FolderOpen className="w-4 h-4 mr-2" />
                            .. (Parent Directory)
                          </button>
                        )}
                        {directoryContents.map((file: NasFile, index: number) => (
                          <button
                            key={index}
                            className="flex items-center justify-between w-full p-2 text-left hover:bg-muted rounded"
                            onClick={() => {
                              if (file.isDirectory) {
                                setCurrentPath(file.path);
                              }
                            }}
                            data-testid={`button-file-${device.id}-${index}`}
                          >
                            <div className="flex items-center">
                              {file.isDirectory ? (
                                <FolderOpen className="w-4 h-4 mr-2 text-blue-500" />
                              ) : (
                                <Music className="w-4 h-4 mr-2 text-green-500" />
                              )}
                              <span className="truncate">{file.name}</span>
                            </div>
                            <span className="text-sm text-muted-foreground">
                              {formatFileSize(file.size)}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                    
                    {directoryContents.length > 0 && (
                      <Button
                        size="sm"
                        className="mt-3"
                        onClick={() => handleScanDevice(device.id, currentPath)}
                        disabled={scanningDevice === device.id}
                        data-testid={`button-scan-path-${device.id}`}
                      >
                        {scanningDevice === device.id ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <Music className="w-4 h-4 mr-2" />
                        )}
                        Scan This Folder
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Music Files Summary */}
      {nasFiles.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Music className="w-6 h-6 text-primary" />
              <span>Discovered Music Files</span>
              <Badge>{nasFiles.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {nasFiles.slice(0, 10).map((file: NasMusicFile) => (
                <div key={file.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Music className="w-4 h-4 text-green-500" />
                    <div>
                      <h4 className="font-medium">{file.title || file.fileName}</h4>
                      <p className="text-sm text-muted-foreground">
                        {file.artist && `${file.artist} • `}
                        {formatFileSize(file.fileSize)} • {file.fileFormat?.toUpperCase()}
                      </p>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline"
                    data-testid={`button-play-${file.id}`}
                  >
                    Play
                  </Button>
                </div>
              ))}
              {nasFiles.length > 10 && (
                <p className="text-center text-muted-foreground">
                  And {nasFiles.length - 10} more files...
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}