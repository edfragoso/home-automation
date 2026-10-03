# React + TypeScript + Vite

# 🏠 Home Automation

Sistema de automação residencial desenvolvido com foco em **modularidade, escalabilidade e integração com dispositivos IoT**.

O projeto começa com funções simples de automação, como controle de iluminação e acionamento de relés, mas sua arquitetura foi planejada para permitir a evolução para sensores, portões, climatização, monitoramento, automações programáveis, comunicação MQTT, ESP32, Raspberry Pi e, futuramente, recursos de inteligência artificial.

---

## 🎯 Objetivo

Criar uma plataforma de automação residencial capaz de:

- 💡 Ligar e desligar iluminação;
- 🔌 Controlar relés e tomadas;
- 🚪 Abrir e fechar portões;
- ❄️ Controlar equipamentos de climatização;
- 🌡️ Monitorar sensores;
- 🚨 Monitorar estados e eventos;
- ⚙️ Criar regras e automações;
- 📡 Comunicar-se com dispositivos IoT;
- 📊 Exibir o estado atual dos dispositivos;
- 🔄 Receber confirmação do estado real dos equipamentos.

A aplicação será desenvolvida de forma incremental, começando pelo controle básico de dispositivos e evoluindo gradualmente para uma plataforma completa de automação.

---

# 🧱 Arquitetura

A arquitetura foi planejada para separar a **interface**, a **lógica de negócio**, a **comunicação** e o **hardware**.

```text
                     HOME AUTOMATION
                            │
             ┌──────────────┴──────────────┐
             │                             │
         FRONTEND                       BACKEND
             │                             │
      React + TypeScript             Node.js + TypeScript
             │                             │
      Styled Components                REST API
             │                             │
             └──────────────┬──────────────┘
                            │
                           MQTT
                            │
              ┌─────────────┴─────────────┐
              │                           │
            ESP32                    Raspberry Pi
              │                           │
        ┌─────┴─────┐               ┌─────┴─────┐
        │           │               │           │
      Relés      Sensores          Relés      Sensores
```

Uma das principais decisões arquiteturais é evitar que o frontend dependa diretamente do hardware.

O React não precisa saber se determinado dispositivo está conectado a um ESP32, Raspberry Pi ou outro controlador.

Ele trabalha com conceitos abstratos como:

```text
Device
Relay
Sensor
Gate
Air Conditioner
```

Isso permite substituir ou ampliar a infraestrutura sem precisar reconstruir a interface.

---

# 💻 Tecnologias

## Frontend

- React
- TypeScript
- Vite
- Styled Components
- React Router

## Backend

Planejado:

- Node.js
- TypeScript
- REST API
- MQTT

## Hardware / IoT

Planejado:

- Raspberry Pi
- ESP32
- Módulos de relé
- Sensores digitais e analógicos
- Comunicação Wi-Fi
- MQTT

---

# 📁 Estrutura do projeto

```text
home-automation/
│
├── frontend/
│   │
│   ├── src/
│   │   │
│   │   ├── app/
│   │   │   ├── App.tsx
│   │   │   ├── routes.tsx
│   │   │   │
│   │   │   └── providers/
│   │   │       └── ThemeProvider.tsx
│   │   │
│   │   ├── components/
│   │   │   ├── Button/
│   │   │   ├── Card/
│   │   │   ├── DeviceCard/
│   │   │   ├── Status/
│   │   │   └── Switch/
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard/
│   │   │   ├── Devices/
│   │   │   └── Settings/
│   │   │
│   │   ├── services/
│   │   │   ├── api/
│   │   │   └── devices/
│   │   │
│   │   ├── hooks/
│   │   │
│   │   ├── types/
│   │   │   ├── device.ts
│   │   │   ├── relay.ts
│   │   │   └── sensor.ts
│   │   │
│   │   ├── styles/
│   │   │   ├── theme.ts
│   │   │   └── GlobalStyles.ts
│   │   │
│   │   └── main.tsx
│   │
│   └── package.json
│
├── backend/
│   │
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── devices/
│   │   ├── mqtt/
│   │   ├── types/
│   │   └── server.ts
│   │
│   └── package.json
│
└── README.md
```

---

# 🖥️ Frontend

O frontend é responsável pela interface de interação com o usuário.

A aplicação será responsiva e deverá funcionar em:

- Computadores;
- Tablets;
- Smartphones.

O frontend não deverá conter regras específicas de hardware.

Por exemplo, o componente de controle não deve saber qual GPIO está sendo utilizado.

Ele deverá trabalhar com uma abstração:

```typescript
relay.turnOn("relay-001");
```

A camada de serviços será responsável pela comunicação necessária.

---

# 🧩 Componentes

Os componentes serão reutilizáveis.

Exemplo:

```text
components/
│
├── Button/
├── Card/
├── DeviceCard/
├── Status/
└── Switch/
```

Um `DeviceCard` poderá representar diferentes dispositivos:

```text
┌────────────────────────────┐
│ 💡 Luz da Sala             │
│                            │
│ ● Online                   │
│                            │
│ Estado: LIGADO             │
│                            │
│          [ DESLIGAR ]      │
└────────────────────────────┘
```

O mesmo componente poderá futuramente representar:

```text
Luz
Tomada
Portão
Ventilador
Ar-condicionado
Bomba
Outro dispositivo
```

---

# 🔌 Modelo de dispositivos

A aplicação utiliza uma abordagem baseada em dispositivos.

Exemplo:

```typescript
export type DeviceType =
  | "relay"
  | "sensor"
  | "gate"
  | "air_conditioner";

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  online: boolean;
}
```

Para relés:

```typescript
export type RelayState = "on" | "off";

export interface Relay {
  id: string;
  deviceId: string;
  name: string;
  state: RelayState;
}
```

Essa estrutura permite adicionar novos tipos de dispositivos sem modificar a estrutura existente.

---

# 🔄 Estado do dispositivo

Um princípio importante do projeto é separar:

**comando enviado**

de

**estado confirmado**.

Por exemplo:

```text
Usuário
   │
   │ "Ligar luz"
   ▼
Frontend
   │
   ▼
API
   │
   ▼
Controlador
   │
   ▼
ESP32
   │
   ▼
Relé
   │
   ▼
Confirmação
   │
   ▼
Estado real = ON
```

A interface não deve simplesmente assumir que o equipamento foi acionado.

O estado deverá, sempre que possível, ser confirmado pelo dispositivo.

---

# 📡 Comunicação

Inicialmente, a aplicação poderá utilizar uma API REST.

Exemplo:

```http
GET /api/devices
```

Para consultar dispositivos.

```http
GET /api/relays/relay-001
```

Para consultar o estado de um relé.

```http
POST /api/relays/relay-001/on
```

Para solicitar o acionamento.

```http
POST /api/relays/relay-001/off
```

Para solicitar o desligamento.

Posteriormente, a comunicação poderá utilizar MQTT:

```text
React
  │
  ▼
Backend
  │
  ▼
MQTT Broker
  │
  ├── ESP32 Sala
  ├── ESP32 Cozinha
  ├── ESP32 Garagem
  └── Raspberry Pi
```

---

# 🏠 Dashboard

O Dashboard será o principal ponto de interação do usuário.

Exemplo:

```text
┌───────────────────────────────────────────┐
│              Minha Casa                   │
├───────────────────────────────────────────┤
│                                           │
│  💡 Sala          💡 Cozinha              │
│  LIGADA           DESLIGADA              │
│                                           │
│  🚪 Portão        ❄️ Ar-condicionado      │
│  FECHADO          DESLIGADO              │
│                                           │
└───────────────────────────────────────────┘
```

A interface será responsiva e adaptará a disposição dos componentes de acordo com o tamanho da tela.

---

# ⚙️ Automação

Em uma etapa posterior, será possível criar regras de automação.

Exemplo:

```text
SE
    presença = detectada

E
    luminosidade < 30%

ENTÃO
    ligar luz da sala
```

Outro exemplo:

```text
SE
    horário >= 23:00

ENTÃO
    desligar todas as luzes
```

As regras deverão ser independentes da interface.

---

# 🌡️ Sensores

A arquitetura permitirá a inclusão de sensores como:

- PIR;
- Temperatura;
- Umidade;
- Luminosidade;
- Presença;
- Abertura de portas;
- Abertura de janelas;
- Consumo de energia;
- Estado de equipamentos.

Exemplo:

```text
Sensor
│
├── id
├── name
├── type
├── value
├── unit
└── online
```

---

# 🚀 Evolução planejada

O projeto será desenvolvido gradualmente.

### Fase 1 — Fundação

- React;
- TypeScript;
- Vite;
- Styled Components;
- Estrutura modular;
- Tema;
- Componentes reutilizáveis;
- Dashboard responsivo.

### Fase 2 — Dispositivos

- Cadastro de dispositivos;
- Relés;
- Estados ON/OFF;
- Estado online/offline;
- Controle de iluminação.

### Fase 3 — Backend

- Node.js;
- REST API;
- Serviços;
- Controle de dispositivos;
- Persistência de dados.

### Fase 4 — IoT

- Raspberry Pi;
- ESP32;
- MQTT;
- Relés físicos;
- Sensores.

### Fase 5 — Automação

- Regras;
- Rotinas;
- Agendamentos;
- Eventos;
- Condições;
- Ações.

### Fase 6 — Monitoramento

- Histórico;
- Logs;
- Eventos;
- Estado dos dispositivos;
- Monitoramento de comunicação.

### Fase 7 — Inteligência

Possível integração futura com:

- Assistente de voz;
- Inteligência artificial;
- Reconhecimento de contexto;
- Rotinas inteligentes;
- Comandos por linguagem natural.

---

# 🔐 Segurança

Como o projeto poderá controlar dispositivos físicos, segurança será considerada desde a arquitetura.

Futuramente deverão ser implementados:

- Autenticação;
- Autorização;
- Controle de usuários;
- Tokens de acesso;
- Comunicação segura;
- Controle de permissões;
- Logs de comandos;
- Proteção da API;
- Validação das mensagens MQTT.

Nenhum dispositivo físico deverá ser considerado confiável apenas por estar conectado à rede local.

---

# 🌱 Princípios do projeto

O desenvolvimento seguirá alguns princípios:

### Modularidade

Cada parte do sistema deve possuir uma responsabilidade bem definida.

### Escalabilidade

A inclusão de novos dispositivos não deve exigir alterações significativas no núcleo da aplicação.

### Reutilização

Componentes e serviços deverão ser reutilizáveis.

### Desacoplamento

Frontend, backend e hardware devem permanecer independentes.

### Tipagem

O TypeScript será utilizado para reduzir erros e melhorar a manutenção do código.

### Evolução incremental

Novos recursos serão adicionados sem comprometer os recursos existentes.

---

# 🛠️ Instalação

Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>
```

Entre no projeto:

```bash
cd home-automation
```

Instale as dependências:

```bash
npm install
```

Execute o ambiente de desenvolvimento:

```bash
npm run dev
```

O Vite disponibilizará a aplicação em uma URL semelhante a:

```text
http://localhost:5173
```

---

# 📌 Status

🚧 **Em desenvolvimento**

O projeto encontra-se em fase inicial de desenvolvimento.

A prioridade atual é construir uma base sólida para o frontend e implementar o primeiro controle de dispositivos utilizando estados simples:

```text
ON
OFF

ONLINE
OFFLINE
```

A infraestrutura física será integrada posteriormente.

---

# 👨‍💻 Desenvolvimento

Este projeto está sendo desenvolvido de forma incremental, priorizando aprendizado, organização do código, boas práticas de desenvolvimento e possibilidade de expansão para uma plataforma completa de automação residencial.

---

## Licença

Projeto em desenvolvimento.