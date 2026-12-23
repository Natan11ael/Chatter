# Design do Chattr

A arte do projeto fica aqui: logo, cores, telas, ícones, posts e vídeos. O repositório é público, então tudo nesta pasta pode ser visto no GitHub. No site da Kattec, em [kattec.com.br/designs](https://kattec.com.br/designs/), aparece só o que o [`config.json`](config.json) escolher.

**Estado atual:** prévia. Com `"preview": true`, nada aparece no site publicado.

> `apps/assets/` é outra coisa: são as imagens embutidas no aplicativo (`apps/src/assets.rs`). Não mova nem renomeie as de lá.

## Pastas

| Pasta | O que guardar |
| --- | --- |
| `logo/` | A logo em SVG e PNG, uma subpasta por versão |
| `cores-e-fontes/` | `paleta.json` e as fontes, com as licenças. A paleta atual é a que o aplicativo já usa, em `apps/src/theme.rs` |
| `telas/` | Fotos do aplicativo no Windows e no Android |
| `icones/` | Ícones em SVG |
| `redes-sociais/` | Posts, stories e capas |
| `videos/` | Vídeos curtos em MP4. Uma imagem com o mesmo nome vira a capa: `demo.mp4` e `demo.jpg` |

Só crie as que usar. O site também reconhece: `cartao-de-visitas`, `banners`, `impressos`, `papelaria`, `componentes`, `personagens`, `cenarios`, `ilustracoes`, `fotos`, `site` e `prototipos`.

Nomes de arquivo: minúsculas, sem acento, com hífen (`conversa-no-android.png`). Sem título no `config.json`, o nome vira a legenda.

## `config.json`

```json
{
  "show": true,
  "preview": true,
  "title": "Chattr",
  "summary": { "pt": "Uma frase em português.", "en": "One sentence in English." },
  "cover": "telas/capa.png",
  "highlights": ["telas/capa.png", "logo/logo.png"],
  "collections": [
    { "folder": "telas", "items": [{ "file": "conversa.png", "title": { "pt": "Conversa", "en": "Chat" } }] },
    "logo"
  ]
}
```

- `cover`: a imagem principal. `highlights`: até cinco, para a página inicial do site.
- `collections`: o que mostrar, na ordem. Só o nome da pasta mostra tudo o que há nela. Sem a lista, entram todas as pastas.
- A paleta vem sozinha de `cores-e-fontes/paleta.json`.

Nas telas, use conversas inventadas: nada de nome, foto ou mensagem de alguém.

## Ver e publicar

1. **Ver antes:** em `Natan11ael/web`, rode `npm start` e abra `http://localhost:8080/designs/`. O site lê esta pasta direto do computador, com a etiqueta "Prévia".
2. **Publicar os designs:** troque `"preview"` para `false` e leve a pasta para a `main`. **O site lê só a `main`**, e o aplicativo novo ainda está no ramo `new-model`. O site se atualiza sozinho em até 3 horas.
3. **Mostrar também em Projetos:** no `projects.json` do repositório `Natan11ael`, troque o `"show"` do `Chatter` para `true`. A página do projeto usa o `README.md` e a descrição do repositório: escreva os dois antes.
