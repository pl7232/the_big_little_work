export interface Client {
  id: number;
  nome: string;
  cpf: string;
  telefone?: string;
  email?: string;
  ativo: boolean;
}

export interface ClientService {
  getAll(): Promise<Client[]>;
  getById(id: number): Promise<Client>;
  create(data: ClientFormData): Promise<Client>;
  update(id: number, data: ClientFormData): Promise<Client>;
  delete(id: number): Promise<void>;
}

export type ClientFormData = Omit<Client, 'id'>;