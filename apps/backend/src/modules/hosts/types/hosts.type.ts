export type HostStatus = "online" | "offline" | "connecting" | "unknown";

export type HostAuthMethod = "private_key" | "password" | "agent";

export interface HostRecord {
  id: number;
  name: string;
  hostname: string;
  description: string | null;
  ssh_port: number;
  ssh_username: string;
  auth_method: HostAuthMethod;
  os_type: string | null;
  status: HostStatus;
  last_seen_at: string | null;
  created_at: string;
  updated_at: string;
}


export interface CreateHostData {
  name: string;
  hostname: string;
  description?: string | null;
  ssh_port: number;
  ssh_username: string;
  auth_method: HostAuthMethod;
  os_type?: string | null;
}


export type UpdateHostData = Partial<CreateHostData>;