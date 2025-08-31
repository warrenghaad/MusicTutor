import * as SMB2 from "@marsaud/smb2";
import { NasDevice, NasMusicFile, InsertNasMusicFile } from "@shared/schema";
import { randomUUID } from "crypto";
import * as path from "path";

export interface NasConnection {
  id: string;
  device: NasDevice;
  connection: any;
  isConnected: boolean;
}

export interface NasFile {
  name: string;
  path: string;
  size: number;
  isDirectory: boolean;
  lastModified: Date;
}

export class NasService {
  private connections: Map<string, NasConnection> = new Map();

  async connectToNas(device: NasDevice): Promise<boolean> {
    try {
      console.log(`Connecting to NAS: ${device.name} at ${device.hostname}`);
      
      let connection;
      
      if (device.protocol === "smb") {
        connection = new (SMB2 as any)({
          share: `\\\\${device.hostname}\\${device.shareName}`,
          domain: device.domain || "WORKGROUP",
          username: device.username || "guest",
          password: device.password || "",
          port: device.port || 445,
          autoCloseTimeout: 0,
        });

        // Test connection by listing root directory
        await new Promise((resolve, reject) => {
          connection.readdir("", (err: any, files: any) => {
            if (err) {
              console.error(`Failed to connect to ${device.name}:`, err);
              reject(err);
            } else {
              console.log(`Successfully connected to ${device.name}`);
              resolve(files);
            }
          });
        });
        
        this.connections.set(device.id, {
          id: device.id,
          device,
          connection,
          isConnected: true,
        });
        
        return true;
      }
      
      throw new Error(`Unsupported protocol: ${device.protocol}`);
    } catch (error) {
      console.error(`Error connecting to NAS ${device.name}:`, error);
      return false;
    }
  }

  async disconnectFromNas(deviceId: string): Promise<void> {
    const conn = this.connections.get(deviceId);
    if (conn && conn.connection) {
      try {
        if (conn.device.protocol === "smb" && conn.connection.close) {
          conn.connection.close();
        }
      } catch (error) {
        console.error(`Error disconnecting from NAS ${deviceId}:`, error);
      }
      this.connections.delete(deviceId);
    }
  }

  async listDirectory(deviceId: string, directoryPath: string = ""): Promise<NasFile[]> {
    const conn = this.connections.get(deviceId);
    if (!conn || !conn.isConnected) {
      throw new Error(`Not connected to NAS device ${deviceId}`);
    }

    return new Promise((resolve, reject) => {
      if (conn.device.protocol === "smb") {
        conn.connection.readdir(directoryPath, (err: any, files: any) => {
          if (err) {
            reject(new Error(`Failed to list directory: ${err.message}`));
            return;
          }

          const nasFiles: NasFile[] = files.map((file: any) => ({
            name: file.Filename,
            path: path.join(directoryPath, file.Filename).replace(/\\\\/g, "/"),
            size: file.EndOfFile || 0,
            isDirectory: !!(file.FileAttributes & 0x10),
            lastModified: new Date(file.LastWriteTime || Date.now()),
          }));

          resolve(nasFiles);
        });
      } else {
        reject(new Error(`Unsupported protocol: ${conn.device.protocol}`));
      }
    });
  }

  async scanMusicFiles(deviceId: string, musicPath: string = ""): Promise<InsertNasMusicFile[]> {
    const musicFiles: InsertNasMusicFile[] = [];
    const musicExtensions = [".mp3", ".flac", ".wav", ".m4a", ".aac", ".ogg", ".wma"];

    try {
      const files = await this.listDirectory(deviceId, musicPath);
      
      for (const file of files) {
        if (file.isDirectory) {
          // Recursively scan subdirectories
          const subFiles = await this.scanMusicFiles(deviceId, file.path);
          musicFiles.push(...subFiles);
        } else {
          const ext = path.extname(file.name).toLowerCase();
          if (musicExtensions.includes(ext)) {
            const musicFile: InsertNasMusicFile = {
              nasDeviceId: deviceId,
              filePath: file.path,
              fileName: file.name,
              fileSize: file.size,
              title: this.extractTitleFromFilename(file.name),
              fileFormat: ext.slice(1), // remove the dot
              lastModified: file.lastModified,
              isAvailable: true,
            };

            // Try to extract metadata from filename
            const metadata = this.parseFilenameMetadata(file.name);
            if (metadata.artist) musicFile.artist = metadata.artist;
            if (metadata.album) musicFile.album = metadata.album;

            musicFiles.push(musicFile);
          }
        }
      }
    } catch (error) {
      console.error(`Error scanning music files in ${musicPath}:`, error);
    }

    return musicFiles;
  }

  async getFileStream(deviceId: string, filePath: string): Promise<NodeJS.ReadableStream> {
    const conn = this.connections.get(deviceId);
    if (!conn || !conn.isConnected) {
      throw new Error(`Not connected to NAS device ${deviceId}`);
    }

    return new Promise((resolve, reject) => {
      if (conn.device.protocol === "smb") {
        const stream = conn.connection.createReadStream(filePath);
        stream.on("error", reject);
        resolve(stream);
      } else {
        reject(new Error(`Unsupported protocol: ${conn.device.protocol}`));
      }
    });
  }

  isConnected(deviceId: string): boolean {
    const conn = this.connections.get(deviceId);
    return conn ? conn.isConnected : false;
  }

  getConnectedDevices(): string[] {
    return Array.from(this.connections.keys()).filter(id => 
      this.connections.get(id)?.isConnected
    );
  }

  private extractTitleFromFilename(filename: string): string {
    // Remove file extension and try to clean up the filename
    const nameWithoutExt = path.parse(filename).name;
    
    // Remove common prefixes like track numbers
    const cleanName = nameWithoutExt
      .replace(/^\d+\s*[-\.\s]+/, "") // Remove track numbers like "01 - " or "01. "
      .replace(/^\d+\s+/, "") // Remove simple track numbers like "01 "
      .trim();
    
    return cleanName || nameWithoutExt;
  }

  private parseFilenameMetadata(filename: string): { artist?: string; album?: string } {
    const nameWithoutExt = path.parse(filename).name;
    
    // Try to parse common formats like "Artist - Song" or "Artist - Album - Song"
    const dashSplit = nameWithoutExt.split(" - ");
    if (dashSplit.length >= 2) {
      return {
        artist: dashSplit[0].trim(),
        album: dashSplit.length >= 3 ? dashSplit[1].trim() : undefined,
      };
    }
    
    return {};
  }

  async testConnection(device: Omit<NasDevice, "id" | "userId" | "createdAt" | "lastConnected">): Promise<boolean> {
    try {
      console.log(`Testing connection to ${device.name} at ${device.hostname}`);
      
      if (device.protocol === "smb") {
        const testConnection = new (SMB2 as any)({
          share: `\\\\${device.hostname}\\${device.shareName}`,
          domain: device.domain || "WORKGROUP",
          username: device.username || "guest",
          password: device.password || "",
          port: device.port || 445,
          autoCloseTimeout: 5000,
        });

        return new Promise((resolve) => {
          testConnection.readdir("", (err: any, files: any) => {
            if (err) {
              console.error(`Test connection failed for ${device.name}:`, err);
              resolve(false);
            } else {
              console.log(`Test connection successful for ${device.name}`);
              testConnection.close();
              resolve(true);
            }
          });
        });
      }
      
      return false;
    } catch (error) {
      console.error(`Error testing NAS connection:`, error);
      return false;
    }
  }
}

export const nasService = new NasService();