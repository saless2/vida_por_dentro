# Vida por Dentro — blog pessoal

Template editorial/introspectivo para um blog sobre **paternidade, vida mental e cotidiano**.

## Arquitetura

- Front-end: HTML + CSS + JavaScript
- Conteúdo: Markdown (`content/posts`)
- Editor: Decap CMS (`/admin`)
- Repositório: GitHub
- Geração automática: GitHub Actions → `data/posts.json`
- Hospedagem: Hostinger (site estático)
- Banco de dados: nenhum
- API paga de conteúdo: nenhuma

## Importante sobre o login do CMS

O Decap CMS usa o backend GitHub. O arquivo `admin/config.yml` está preparado, mas você precisa configurar um OAuth para permitir que o `/admin` faça login no GitHub.

Se preferir não configurar OAuth agora, você pode publicar diretamente pelo GitHub editando os arquivos Markdown.

## Estrutura do post

Cada arquivo em `content/posts` tem frontmatter:

```yaml
---
title: "Título"
date: 2026-12-02
category: "Paternidade"
excerpt: "Resumo curto"
cover: "/images/uploads/minha-imagem.jpg"
published: true
---

Texto do artigo...
```

## Hostinger

1. Crie um repositório GitHub e envie este projeto.
2. No hPanel da Hostinger, conecte o repositório ao site.
3. O diretório público deve conter `index.html`.
4. Aponte o domínio para a hospedagem.
5. A cada publicação no GitHub, o workflow gera `data/posts.json`.

## Se quiser usar somente o GitHub

Não é necessário nenhum serviço externo. Você pode criar um arquivo Markdown em `content/posts`, fazer commit e push. O GitHub Action transforma os posts em JSON para o site.
