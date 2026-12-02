# Eloise Carvalho — Portfólio acadêmico

Site estático em português para apresentação acadêmica de Eloise Carvalho, estudante de Medicina da UESPI. O visual segue o `DESIGN.md` fornecido: fundo papel, superfícies brancas, bordas finas, destaques planos e ilustrações vetoriais.

## Executar

Abra `index.html` no navegador, ou rode `npm run dev` (requer Python 3) e acesse http://127.0.0.1:8789. Não é necessário instalar dependências. `npm run check` valida a sintaxe do JavaScript.

## Conteúdo

- Casos Clínicos das Aulas Práticas.
- Aulas Práticas com Boneco.
- Aulas Práticas com Caso Clínico sobre Diarreia.
- Folders: os quatro PDFs originais, com prévias, visualização e download.
- Mensagem final de apresentação acadêmica.

As três abas de aulas apresentam os temas e eixos de aprendizado. Não foram fornecidos relatos de atividades ou casos individuais, portanto o site não atribui à estudante experiências específicas, procedimentos realizados ou dados de pacientes. A mensagem final é uma proposta editorial para a apresentação. Os créditos dos materiais em PDF foram preservados nos arquivos originais.

## Editar

- `index.html`: textos, estrutura e ilustrações vetoriais.
- `styles.css`: estilos, responsividade, impressão e movimento reduzido.
- `app.js`: abas acessíveis por teclado e visualizador de PDF.
- `folder-1.pdf` a `folder-4.pdf`: materiais originais.
- `assets/folders/`: prévias da primeira página dos materiais.

As abas aceitam os links `#casos`, `#boneco`, `#diarreia` e `#folders`. O site funciona sem fontes, scripts ou imagens de serviços externos. Sem JavaScript, todas as seções permanecem visíveis e os downloads continuam disponíveis.

## Hospedagem

Pode ser hospedado em qualquer servidor de arquivos estáticos. Publique a pasta raiz, mantendo os caminhos relativos dos arquivos. Não há etapa de build nem variáveis de ambiente.

Repositório: https://github.com/agenciadamkt/eloisecarvalho.git
