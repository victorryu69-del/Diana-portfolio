# Portfólio Diana Alcalde

Site de uma página (HTML, CSS e JS puros, sem framework), em português e inglês.

## Onde mexer

- **Textos, projetos, contatos e sobre:** `js/content.js`. Cada texto tem `pt` e `en`.
- **Imagens dos projetos:** salve em `assets/projetos/` (de preferência WebP, ~2000px de largura) e troque os caminhos em `projects[].images`. A primeira imagem é a capa; as outras abrem ao clicar no projeto.
- **Foto do sobre:** `about.photo` (use `null` para esconder).
- **Currículo:** coloque o PDF em `assets/` e preencha `cv` com o caminho.
- **Cores e tamanhos:** variáveis no topo de `css/style.css`.

Tudo que está em `assets/placeholder/` e os textos Lorem Ipsum são provisórios.

## Publicar (GitHub + Vercel)

1. No GitHub, crie o repositório `diana-portfolio` → "uploading an existing file" → arraste **o conteúdo** desta pasta (index.html, css, js, assets, favicon.svg) → Commit.
2. No Vercel: Add New → Project → importar `diana-portfolio` → Deploy (sem configurar nada: é site estático).
3. Toda alteração enviada ao GitHub atualiza o site sozinha.
