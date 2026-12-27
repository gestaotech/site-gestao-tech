# Gestão Tech — site institucional

Site institucional da Gestão Tech, publicado como arquivos estáticos com HTML5, CSS3 e JavaScript puro.

## Publicação na Vercel

A configuração versionada em `vercel.json` define:

- **Framework Preset:** Other (`framework: null`).
- **Build Command:** desativado (`buildCommand: null`).
- **Install Command:** vazio para não instalar dependências npm.
- **Output Directory:** raiz do repositório (`.`).

O ponto de entrada é `index.html`. CSS, JavaScript e recursos são servidos diretamente a partir da raiz.

## Estrutura principal

```text
site-gestao-tech/
├── index.html
├── solucoes/                 # páginas comerciais dos cinco sistemas
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── brand/
│   └── site/
├── docs/
└── vercel.json
```

## Visualização local

É possível abrir `index.html` diretamente ou iniciar um servidor HTTP local:

```bash
python -m http.server 8000
```

Depois, acesse `http://localhost:8000`.

## Identidade visual

A experiência institucional B2B utiliza o logotipo existente e uma paleta coerente com o seu azul: azul-marinho `#101E36`, azul `#175CD3`, branco e tons neutros. Os títulos mantêm Manrope e o corpo de texto utiliza Inter. A ilustração do painel é conceitual, não uma captura de produto.

## Funcionalidades

- Navegação responsiva e menu móvel acessível.
- Navegação por âncoras, foco visível e link para pular ao conteúdo.
- Portfólio de soluções com chamadas comerciais que selecionam automaticamente o interesse no formulário.
- Formulário comercial B2B (nome, empresa, telefone, e-mail opcional, interesse e necessidade) com validação no navegador e preparação de mensagem para WhatsApp.
- Suporte à impressão e preferência por movimento reduzido.
- Ano automático no rodapé.

## Contato

O formulário prepara uma mensagem para o WhatsApp. O site não possui backend nem armazena os dados enviados.

## Observações de publicação

O `vercel.json` mantém a publicação estática. O diretório `src/` contém código legado da migração para Next.js e não é utilizado pelo site publicado.

## Apresentações comerciais

Cada produto possui sua própria página HTML em `solucoes/`, com recursos, público-alvo, benefícios, acesso ao sistema e contato comercial. Os endereços de retorno ao formulário usam `?interesse=...#contato` para selecionar automaticamente a opção válida no campo de solução. A página inicial e o rodapé direcionam diretamente às apresentações.
