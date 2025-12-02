// Interfaces para o Response da API Gateway/Lambda
export interface LambdaResponse {
    statusCode: number;
    body: string; // O body é uma string JSON que precisa ser parseada
    headers?: {
    [key: string]: string;
    };
}

// Interface para o conteúdo dentro do body (após parse)
export interface ApiResponseBody {
    success: boolean;
    total: number;
    data: Agendamento[];
}

// Interface para cada agendamento
export interface Agendamento {
    id: string;
    nome_cliente: string;
    data: string; // Formato: "DD/MM/YYYY"
    horario: string; // Formato: "HH:MM"
    servico: string;
    status: 'pendente_confirmacao' | 'confirmado' | 'cancelado' | 'concluido' | string;
    telefone: string;
    timestamp: string; // ISO string
    timestamp_brasil: string; // Formato: "DD/MM/YYYY, HH:MM:SS"
}

// Tipo para o status (opcional, para melhor tipagem)
export type StatusAgendamento = 
    | 'pendente_confirmacao' 
    | 'confirmado' 
    | 'cancelado' 
    | 'concluido';