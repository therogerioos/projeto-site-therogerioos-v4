
## Portfólio Pessoal – Visão Geral Técnica

O **Portfólio** é uma aplicação web completa que combina **site institucional**, **editor de conteúdo próprio (Scriba)** e **API dedicada**, permitindo a criação, edição, versionamento e publicação de conteúdos dinâmicos de forma segura e estruturada.

A solução foi projetada para funcionar como uma **plataforma de conteúdo desacoplada**, onde o front-end consome dados estruturados fornecidos pela API, eliminando dependência de CMS de terceiros.

---

## Front-end – Site Portfólio

O **Front-end do Portfólio** é responsável pela apresentação do conteúdo, navegação e experiência do usuário, com foco em performance, semântica e escalabilidade.

### Tecnologias

* **React**
* **TypeScript**
* **Next.js**
* **Tailwind CSS**
* **Docker**

### Responsabilidades

* Renderização de páginas institucionais e técnicas
* Consumo de conteúdo dinâmico via API REST
* Leitura e renderização de documentos estruturados em **JSON**
* SEO técnico com uso de rotas dinâmicas e metadados
* Estrutura semântica e acessível
* Renderização de componentes ricos (código, listas, tabelas, embeds)

### Características Técnicas

* Arquitetura orientada a componentes
* Tipagem forte para contratos de dados da API
* Separação entre layout, conteúdo e lógica
* Estratégia de renderização otimizada para conteúdo técnico
* Preparado para crescimento do volume de conteúdo

---

## Scriba – Editor de Conteúdo

O **Scriba** é um editor de conteúdo proprietário, desenvolvido para criar e editar textos técnicos de forma estruturada, produzindo **JSON normalizado** compatível com a API e o front-end.

### Tecnologias

* **React**
* **TypeScript**
* **Editor baseado em blocos**
* **TipTap**
* **Docker**

### Responsabilidades

* Criação e edição de conteúdos ricos (textos, listas, código, tabelas, imagens, embeds)
* Geração de documentos estruturados em JSON
* Normalização e validação de blocos de conteúdo
* Controle de tipos de blocos (heading, paragraph, list, code, quote, etc.)
* Integração direta com a API para persistência no banco

### Características Técnicas

* Modelo de dados desacoplado de HTML
* Conversão dinâmica JSON ↔ Renderização visual
* Controle fino de seleção, ordenação e transformação de blocos
* Extensível para novos tipos de conteúdo
* Pensado para evitar dependência de editores WYSIWYG genéricos

---

## API – Conteúdo e Persistência

A **API do Portfólio** é responsável pela persistência, versionamento e entrega de conteúdos criados no Scriba, além de servir dados para o site público.

### Tecnologias

* **Next.js**
* **RestFull**
* **MongoDB**
* **Redis**
* **JWT (quando aplicável)**
* **Docker**

### Responsabilidades

* CRUD completo de conteúdos
* Persistência de documentos JSON no MongoDB
* Versionamento e histórico de edições
* Exposição de endpoints públicos e protegidos
* Validação de schema de conteúdo
* Integração direta com o Scriba e o front-end público

### Características Técnicas

* Modelagem de documentos orientada a conteúdo
* Estrutura flexível para diferentes tipos de post
* Separação clara entre camada de dados e regras de negócio
* Preparada para escalabilidade horizontal
* API pensada como **Content Backend**

---

## Diferenciais do Projeto

* Editor de conteúdo proprietário
* Conteúdo estruturado em JSON (não HTML)
* Front-end desacoplado da camada de dados
* Elimina dependência de CMS externos
* Projeto orientado a conteúdo técnico
* Arquitetura próxima a soluções headless profissionais

---

## Aplicações do Projeto

* Portfólio técnico avançado
* Blog técnico escalável
* Base de conhecimento
* Documentação personalizada
* Plataforma de conteúdo própria

