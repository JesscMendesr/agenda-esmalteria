
# Agenda Esmalteria

Aplicação Angular para visualização e gestão de agendamentos de uma esmalteria, integrando com backend serverless (AWS Lambda + DynamoDB).

## Funcionalidades
- Listagem de agendamentos vindos de API AWS Lambda
- Visualização de status, datas, horários e serviços
- Interface responsiva com Angular Material
- Pipe customizada para exibir status amigável

## Estrutura do Projeto

```
src/
	app/
		components/
			schedule-cards/         # Cards de agendamento
		interfaces/              # Tipos e interfaces de resposta da API
		pipes/                   # Pipes customizadas (ex: status)
		services/                # Serviços de integração com API
		app.module.ts            # Módulo principal
		app.component.*          # Componente raiz
```

## Principais arquivos
- `src/app/services/Schedules.service.ts`: Consome a API Lambda para listar agendamentos
- `src/app/components/schedule-cards/`: Exibe os cards de agendamento
- `src/app/pipes/status.pipe.ts`: Pipe para traduzir status do backend
- `src/app/interfaces/list-schedule-response.type.ts`: Tipos das respostas da API

## Comandos úteis

### Rodar localmente
```sh
npm install
npm start
# ou
ng serve
```
Acesse: http://localhost:4200/

### Build para produção
```sh
npm run build --prod
# ou
ng build --configuration production
```
Os arquivos finais ficam em `dist/agenda-esmalteria/`

### Testes
```sh
npm test
# ou
ng test
```

## Integração com Backend
O serviço `SchedulesService` consome a API Lambda (endpoint configurado em `apiUrl`). O backend retorna todos os agendamentos salvos no DynamoDB.

Exemplo de resposta esperada:
```json
{
	"success": true,
	"total": 2,
	"data": [
		{
			"id": "1700000000000",
			"nome_cliente": "Maria Silva",
			"data": "25/03/2024",
			"horario": "14:00",
			"servico": "Manicure completa",
			"status": "pendente_confirmacao",
			"telefone": "+5511999999999",
			"timestamp": "2024-03-25T17:00:00.000Z",
			"timestamp_brasil": "25/03/2024 14:00:00"
		}
	]
}
```

## Personalização
- Para trocar o endpoint da API, edite `apiUrl` em `Schedules.service.ts`.
- Para adicionar novos status, edite o objeto `statusMap` em `status.pipe.ts`.

## Deploy
Você pode hospedar o build em qualquer serviço de arquivos estáticos (S3, Amplify, Vercel, Netlify, etc).

### Exemplo AWS S3
```sh
aws s3 sync dist/agenda-esmalteria s3://seu-bucket --delete
```
Lembre de ativar hospedagem estática no bucket.

## Dicas
- O projeto usa Angular 17 e Angular Material.
- O backend espera que o frontend consuma o endpoint já configurado.
- O pipe de status facilita a tradução dos status técnicos para nomes amigáveis.

---
README gerado automaticamente para facilitar onboarding e manutenção.
