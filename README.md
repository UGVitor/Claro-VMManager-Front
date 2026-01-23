# 🖥️ Claro-VMManager - Frontend

Frontend desenvolvido em **Angular 19** para gerenciamento de máquinas virtuais, permitindo criar, listar, editar, remover e controlar o status das máquinas de forma simples e intuitiva. A aplicação inclui sistema de autenticação JWT, dashboard com visualizações, controle completo de VMs e visualização do histórico de auditoria.

---

## 📋 Índice

- [Funcionalidades](#-funcionalidades)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Pré-requisitos](#-pré-requisitos)
- [Como Executar](#-como-executar)
- [Integração com Backend](#-integração-com-backend)
- [Autenticação](#-autenticação)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Regras de Negócio](#-regras-de-negócio)
- [Comandos Disponíveis](#-comandos-disponíveis)

---

## 🚀 Funcionalidades

### Autenticação e Autorização
* 🔐 **Registro de usuários** - Criação de novas contas
* 🔑 **Login com JWT** - Autenticação via token
* 🛡️ **Proteção de rotas** - AuthGuard para páginas protegidas
* 💾 **Gerenciamento de sessão** - Armazenamento seguro de tokens em sessionStorage
* 🚪 **Logout** - Encerramento de sessão

### Gerenciamento de VMs
* 📋 **Listagem completa** de máquinas virtuais
* 🔍 **Busca por ID** - Filtro rápido de máquinas
* ➕ **Criação de novas máquinas** (até 5 VMs por usuário)
* ✏️ **Edição de dados** das máquinas (nome, CPU, RAM, memória, disco)
* ❌ **Remoção de máquinas**
* 🔄 **Controle de status** (RUNNING, STOPPED, SUSPENDED)
* ⚡ **Controle em massa** - Iniciar/parar/suspender todas as VMs
* 🔐 **Validação de regras** de transição de status
* ✅ **Validação de dados** no frontend

### Dashboard
* 📊 **Gráficos de status** das VMs (Chart.js)
* 📈 **Visualização de capacidade** utilizada
* 📉 **Métricas em tempo real**
* 🎨 **Interface interativa** e responsiva

### Sistema de Auditoria
* 📝 **Visualização do histórico** de execuções de tarefas
* 🔍 **Listagem completa** de todas as ações realizadas nas VMs
* 📅 **Rastreamento temporal** de operações
* 👤 **Identificação do usuário** que executou cada ação

---

## 🛠️ Tecnologias Utilizadas

* **Angular 19** (Standalone Components)
* **TypeScript 5.7**
* **HTML5**
* **SCSS**
* **RxJS 7.8** (Programação reativa)
* **Angular Router** (Navegação e rotas protegidas)
* **Chart.js 4.5** (Gráficos e visualizações)
* **ngx-toastr 18.0** (Notificações toast)
* **Angular CLI 19.2.19**
* **Angular HTTP Client** (Comunicação com API REST)

---

## 📦 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

* [Node.js](https://nodejs.org/) (versão 18+ recomendada)
* [npm](https://www.npmjs.com/) (geralmente vem com Node.js)
* [Angular CLI](https://angular.io/cli) (versão 19+)
* **Backend Spring Boot** rodando localmente (porta padrão `8080`)

### Instalação do Angular CLI

```bash
npm install -g @angular/cli
```

---

## ▶️ Como Executar

### 1️⃣ Clonar o repositório

```bash
git clone https://github.com/SEU_USUARIO/Claro-VMManager-Front.git
cd Claro-VMManager-Front
```

> **⚠️ Observação:** Certifique-se de que o backend está rodando e configurado corretamente.

---

### 2️⃣ Instalar as dependências

```bash
npm install
```

---

### 3️⃣ Configurar a URL da API (se necessário)

Por padrão, a aplicação está configurada para se conectar ao backend em:

```
http://localhost:8080
```

Se o backend estiver em outra URL, você precisará atualizar os serviços:
- `src/app/services/login.service.ts` (linha 12)
- `src/app/pages/home/home.component.ts` (linha 38)
- `src/app/pages/dashboard/dashboard.component.ts` (linha 20)
- `src/app/services/vm-task.service.ts` (linha 11)

---

### 4️⃣ Rodar o projeto

```bash
ng serve
```

ou

```bash
npm start
```

A aplicação estará disponível em:

```
http://localhost:4200
```

A aplicação recarrega automaticamente sempre que você modificar qualquer arquivo de origem.

---

## 🔗 Integração com Backend

Este frontend consome uma **API REST** desenvolvida em **Spring Boot** com os seguintes endpoints:

### Endpoints de Autenticação

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `POST` | `/auth/v1/register` | Registra um novo usuário |
| `POST` | `/auth/v1/login` | Autentica e retorna JWT |

### Endpoints de Máquinas Virtuais

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/vm/v1` | Lista todas as máquinas virtuais |
| `GET` | `/vm/v1/{id}` | Busca uma máquina por ID |
| `POST` | `/vm/v1` | Cria uma nova máquina virtual |
| `PATCH` | `/vm/v1/{id}` | Atualiza dados da VM (nome, CPU, RAM, memória, disco) |
| `PATCH` | `/vm/v1/status/{id}` | Atualiza o status de uma máquina |
| `DELETE` | `/vm/v1/{id}` | Remove uma máquina virtual |

### Endpoints de Auditoria

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `GET` | `/tasks/v1` | Lista todas as execuções de tarefas (histórico de auditoria) |

### Configuração do Backend

Certifique-se de que o backend esteja rodando em:

```
http://localhost:8080
```

Para mais informações sobre o backend, consulte o repositório:
```
https://github.com/lucasptrick/VirtualMachineSystems.git
```

> **⚠️ Importante:** Use a branch `v2-Authentication` para garantir compatibilidade.

---

## 🔐 Autenticação

### Fluxo de Autenticação

1. **Registro/Login**: O usuário se registra ou faz login através dos endpoints `/auth/v1/register` ou `/auth/v1/login`
2. **Token JWT**: O backend retorna um token JWT que é armazenado em `sessionStorage`
3. **Proteção de Rotas**: O `AuthGuard` verifica a presença do token antes de permitir acesso às rotas protegidas
4. **Sessão**: O token permanece válido durante a sessão do navegador

### Rotas Protegidas

As seguintes rotas requerem autenticação (protegidas por `AuthGuard`):
- `/home` - Listagem de VMs
- `/dashboard` - Dashboard com gráficos
- `/vmcreate` - Criação de VMs
- `/vmupdate/:id` - Edição de VMs

### Rotas Públicas

- `/` - Página de boas-vindas
- `/login` - Página de login
- `/signup` - Página de registro
- `/tasklist` - Listagem de tarefas (auditoria)

### Armazenamento de Token

O token JWT é armazenado em `sessionStorage` com a chave `auth-token`. O nome do usuário é armazenado com a chave `username`.

---

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── components/              # Componentes reutilizáveis
│   │   ├── default-login-layout/ # Layout padrão para páginas de autenticação
│   │   ├── primary-input/       # Componente de input reutilizável
│   │   └── task-list/            # Componente de listagem de tarefas (auditoria)
│   ├── models/                   # Modelos e interfaces TypeScript
│   │   ├── vm.model.ts           # Interface da máquina virtual
│   │   └── vm-task-execution.model.ts  # Interface de execução de tarefas
│   ├── pages/                    # Páginas da aplicação
│   │   ├── dashboard/             # Dashboard com gráficos
│   │   ├── home/                  # Listagem principal de VMs
│   │   ├── login/                 # Página de login
│   │   ├── signup/                # Página de registro
│   │   ├── vmcreate/              # Criação de VMs
│   │   ├── vmupdate/              # Edição de VMs
│   │   └── welcomepage/           # Página inicial
│   ├── services/                 # Serviços e lógica de negócio
│   │   ├── authguard.service.ts  # Guard para proteção de rotas
│   │   ├── authservice.ts        # Serviço de autenticação
│   │   ├── login.service.ts      # Serviço de login/registro
│   │   └── vm-task.service.ts    # Serviço de tarefas (auditoria)
│   ├── types/                    # Tipos TypeScript
│   │   └── login-response.type.ts # Tipo de resposta de login
│   ├── app.component.ts          # Componente raiz
│   ├── app.config.ts             # Configuração da aplicação
│   └── app.routes.ts             # Rotas da aplicação
├── assets/                       # Recursos estáticos
│   └── svg/                      # Ícones SVG
│       ├── email-icon.svg
│       ├── logo.svg
│       ├── mainIlustration.svg
│       └── password-icon.svg
├── styles/                       # Estilos globais
│   ├── variables.scss            # Variáveis SCSS
│   └── styles.scss               # Estilos globais
├── index.html                    # HTML principal
└── main.ts                       # Ponto de entrada da aplicação
```

---

## 📌 Regras de Negócio

### Limite de Máquinas Virtuais
* Máximo de **5 máquinas virtuais** por usuário
* Tentativas de criar mais de 5 VMs são bloqueadas no frontend e backend

### Transições de Status

As transições de status seguem as seguintes regras:

* ✅ `STOPPED → RUNNING`
* ✅ `RUNNING → STOPPED`
* ✅ `RUNNING → SUSPENDED`
* ✅ `SUSPENDED → RUNNING`
* ✅ `SUSPENDED → STOPPED`

Tentativas inválidas são bloqueadas tanto no **frontend** quanto no **backend**.

### Validações de Dados

* **Nome:** Não nulo, mínimo de 5 caracteres
* **CPU:** Valor positivo (inteiro)
* **RAM:** Valor positivo (decimal)
* **Memória:** Valor positivo (decimal)
* **Disco:** Valor positivo (decimal)

### Sistema de Auditoria

O backend registra automaticamente todas as ações realizadas nas VMs:
- `CREATE VM` - Quando uma nova VM é criada
- `UPDATE VM` - Quando os dados de uma VM são atualizados
- `UPDATE STATUS VM to {STATUS}` - Quando o status é alterado
- `DELETE VM` - Quando uma VM é excluída

O frontend exibe esse histórico através da página `/tasklist`.

---

## 🧪 Comandos Disponíveis

### Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
ng serve
# ou
npm start

# Build para desenvolvimento com watch
npm run watch
```

### Build

```bash
# Build de produção
ng build
# ou
npm run build
```

Os artefatos compilados serão armazenados no diretório `dist/claro-vmmanager-front`.

### Testes

```bash
# Executar testes unitários
ng test
# ou
npm test
```

---

## 🎨 Interface

A aplicação possui:

* 🎨 **Layout moderno e responsivo**
* 📱 **Design adaptável** para diferentes tamanhos de tela
* 🖱️ **Edição inline** de dados
* 💬 **Feedback visual** de ações (toast notifications)
* 📊 **Dashboard com gráficos interativos** (Chart.js)
* 🎯 **Interface intuitiva** e fácil de usar
* 🔄 **Atualização em tempo real** dos dados

---

## 🔒 Segurança

* ✅ **Autenticação baseada em tokens JWT**
* ✅ **Armazenamento seguro** de credenciais em `sessionStorage`
* ✅ **Proteção de rotas** com `AuthGuard`
* ✅ **Validação de dados** no frontend e backend
* ✅ **CORS configurado** no backend para aceitar requisições do frontend

**⚠️ Recomendações:**
- Em produção, considere implementar interceptors HTTP para adicionar automaticamente o token JWT em todas as requisições
- Implemente refresh tokens para melhorar a segurança
- Use HTTPS em produção

---

## 📝 Scripts NPM

| Comando | Descrição |
|---------|-----------|
| `npm start` | Inicia o servidor de desenvolvimento |
| `npm run build` | Compila o projeto para produção |
| `npm run watch` | Compila e observa mudanças |
| `npm test` | Executa os testes unitários |

---

## 🐛 Troubleshooting

### Problema: Backend não está respondendo

**Solução:** 
1. Verifique se o backend Spring Boot está rodando na porta `8080`
2. Verifique se a URL da API está correta nos serviços
3. Confirme que o banco de dados PostgreSQL está configurado e rodando

### Problema: Erro de CORS

**Solução:** Certifique-se de que o backend está configurado para aceitar requisições do frontend (`http://localhost:4200`). O backend deve ter CORS configurado.

### Problema: Erro ao instalar dependências

**Solução:** 
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Problema: Token não está sendo enviado nas requisições

**Solução:** Atualmente, o token é armazenado mas pode não estar sendo enviado automaticamente. Considere implementar um HTTP Interceptor para adicionar o token em todas as requisições.

### Problema: Erro 401 (Não autorizado)

**Solução:** 
1. Verifique se você está logado (token presente no sessionStorage)
2. Faça login novamente se o token expirou
3. Verifique se o backend está configurado para aceitar tokens JWT

---

## 📊 Modelo de Dados

### VirtualMachine

```typescript
interface VM {
  id: number;
  name: string;
  status: 'RUNNING' | 'STOPPED' | 'SUSPENDED';
  cpu: number;
  ram: number;
  memory: number;
  disk: number;
  dataCriacao?: string; // Data de criação (opcional no frontend)
}
```

### VmTaskExecution (Auditoria)

```typescript
interface VmTaskExecution {
  username: string;      // Nome do usuário que executou a ação
  vmName: string;         // Nome da VM afetada
  action: string;         // Tipo de ação (CREATE VM, UPDATE VM, etc.)
  executedAt: string;     // Data e hora da execução
}
```

### LoginResponse

```typescript
interface LoginResponse {
  token: string;  // Token JWT
  name: string;   // Nome do usuário
}
```

---

Desenvolvedor 
**Vitor Freitas**
💼 **Tecnologias:** Java | Spring Boot | Spring Security | PostgreSQL

📧 **Email:** developer.vitord@gmail.com

🔗 **LinkedIn:** [Vitor Dias](https://www.linkedin.com/in/vitor-dias-5450b5194/)

---

## 📄 Licença

Sinta-se à vontade para usar, estudar e melhorar! 🚀

---

## 📚 Recursos Adicionais

* [Angular Documentation](https://angular.dev)
* [Angular CLI Overview](https://angular.dev/tools/cli)
* [Chart.js Documentation](https://www.chartjs.org/docs/latest/)
* [RxJS Documentation](https://rxjs.dev/)
* [Spring Boot Documentation](https://docs.spring.io/spring-boot/4.0.1/reference/htmlsingle/)
* [Swagger UI](http://localhost:8080/swagger-ui/index.html) (quando o backend estiver rodando)

---
## 👤 Autor

**Vitor Freitas**

- 📧 Email: developer.vitord@gmail.com
- 💼 LinkedIn: [Vitor Dias](https://www.linkedin.com/in/vitor-dias-5450b5194/)
---

**Desenvolvido usando Angular e Spring Boot**
