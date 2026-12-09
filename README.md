# Sortie Game Site

## Sobre o projeto

Site simples para sortear um jogo de forma rápida. Ao clicar no botão, o site escolhe aleatoriamente um jogo da lista e mostra o nome na tela, sem repetir o último jogo sorteado.

O projeto está publicado no GitHub Pages: [abrir o site](https://bruno-calm0n.github.io/sortie-game-site/).

## Arquitetura

É um site estático, sem backend e sem etapa de build:

- **`index.html`**: estrutura da página, com a área de resultado e o botão de sorteio.
- **`styles.css`**: aparência da página.
- **`app.js`**: carrega a lista de jogos, faz o sorteio e atualiza a tela.
- **`jogos.json`**: lista de jogos usada no sorteio, cada um com `id` e `nome`.

Ao abrir a página, o `app.js` busca o `jogos.json` com `fetch`. O botão só é habilitado depois que a lista carrega.

## Diagrama

```mermaid
flowchart LR
    U[Usuário] -->|abre a página| P[index.html + styles.css]
    P --> J[app.js]
    J -->|fetch| D[(jogos.json)]
    U -->|clica em sortear| J
    J -->|mostra o jogo sorteado| P
```

## Linguagens e tecnologias

| Tipo | Item |
| --- | --- |
| Linguagem | HTML |
| Linguagem | CSS |
| Linguagem | JavaScript (sem frameworks) |
| Dados | JSON |
| Hospedagem | GitHub Pages |

## Como executar

Como o `app.js` carrega o `jogos.json` com `fetch`, o ideal é servir a pasta por um servidor local em vez de abrir o arquivo direto:

```bash
npx serve .
```

Ou, com Python:

```bash
python -m http.server 8000
```

Depois, acesse o endereço mostrado no terminal.

## Estrutura de pastas

```text
.
├── index.html     # página principal
├── styles.css     # estilos
├── app.js         # lógica do sorteio
└── jogos.json     # lista de jogos
```

## Detalhes do projeto

Para adicionar um jogo, inclua um novo item no `jogos.json` com o próximo `id` da sequência:

```json
{ "id": 51, "nome": "Nome do jogo" }
```

Os `id` precisam ser sequenciais a partir de 1, porque o sorteio escolhe um número entre 1 e o total de jogos.
