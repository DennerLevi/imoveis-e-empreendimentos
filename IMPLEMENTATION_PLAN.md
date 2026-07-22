# Plano de Implementação — SITE-008 Imóveis e Empreendimentos

## Controle do plano

- Tipo: projeto novo, template white-label estático.
- Complexidade: simples.
- Estado geral: planejamento pronto para execução.
- Referência: padrões técnicos dos Sites 001–003; jornada imobiliária nova.
- Resultado: uma landing por empreendimento, publicável na Vercel e sem backend.

## Objetivo e uso comercial

Criar uma landing premium para apresentar um único imóvel ou empreendimento e captar pedidos de informações e visita. O template deve equilibrar desejo, dados objetivos e transparência; não é um portal de imóveis.

Clientes ideais:

- corretores e imobiliárias divulgando um lançamento específico;
- construtoras e incorporadoras com campanha por empreendimento;
- proprietários ou loteamentos com material autorizado e atendimento comercial definido.

Sinais em anúncios:

- “landing de empreendimento”, “captação imobiliária”, “lançamento”;
- pedido de galeria, plantas, localização, diferenciais, WhatsApp e formulário;
- mídia paga com Pixel/analytics e acompanhamento de leads;
- um produto central, não um catálogo dinâmico.

Se houver múltiplos imóveis pesquisáveis, filtros, favoritos, painel, importação de portais ou login, tratar como aplicação imobiliária, não como esta landing.

## Resultado de demonstração

Um empreendimento fictício identificado como demonstração, com imagens licenciadas ou claramente conceituais, planta demonstrativa e dados não comerciais. O visitante entende proposta, diferenciais e localização, consulta material e solicita contato/visita por formulário externo ou WhatsApp. Nenhuma condição fictícia é apresentada como oferta vigente.

## Funcionamento atual e esperado

Fluxo atual:

- não há template imobiliário no portfólio;
- SITE-003 capta leads, mas não contempla galeria, plantas, localização e ficha do empreendimento.

Fluxo desejado:

1. visitante identifica empreendimento, região e proposta na primeira dobra;
2. explora diferenciais, imagens, plantas e ficha objetiva;
3. entende localização e pontos autorizados de interesse;
4. consulta condições somente quando vigentes e aprovadas;
5. envia lead por formulário externo, WhatsApp ou agenda externa de visita;
6. equipe comercial continua o atendimento fora da landing.

## Decisões técnicas

- Astro + TypeScript + Tailwind, geração estática e Vercel.
- Uma instância por empreendimento; conteúdo e mídia centralizados.
- Formulário, WhatsApp e agenda de visita são externos e configuráveis.
- Sem Supabase, catálogo, painel, CRM, disponibilidade ou preço em tempo real.
- Tracking opcional com consentimento quando aplicável; eventos não incluem dados pessoais.
- Vídeo no hero é opcional, otimizado, sem áudio automático e com poster/fallback.

## Seções e ordem exata

1. aviso legal/comercial curto quando exigido;
2. cabeçalho com marca do empreendimento e CTA;
3. hero com imagem/vídeo otimizado, localização, proposta e formulário curto ou CTA;
4. visão geral e ficha objetiva;
5. diferenciais em composição editorial;
6. galeria de imagens e vídeo opcional;
7. plantas/tipologias com legendas;
8. áreas comuns e características;
9. localização, mapa e pontos de interesse verificáveis;
10. condições autorizadas e aviso de disponibilidade/alteração;
11. incorporadora, construtora ou responsável e credenciais verdadeiras;
12. formulário completo, WhatsApp e agenda externa de visita;
13. FAQ;
14. CTA final;
15. rodapé com políticas, créditos e informações obrigatórias fornecidas pelo cliente.

## Direção visual distinta

- Layout: hero cinematográfico, seções de largura total, ficha técnica em grid e plantas em fundo claro.
- Paleta demo: carvão #171717, areia #D7C4A3, dourado fosco #A9854E, marfim #F7F3EB.
- Tipografia: Bodoni Moda nos títulos e IBM Plex Sans no corpo/dados.
- Imagens: arquitetura, implantação e entorno em alta qualidade, com distinção entre foto, render e imagem ilustrativa.
- Componentes marcantes: ficha vertical, galeria imersiva manual, tabs acessíveis de tipologia, mapa editorial e formulário em cartão sobreposto.
- Movimento: reveal discreto e galeria manual; sem autoplay obrigatório.

## Materiais necessários do cliente

- marcas, responsáveis, contatos e autorizações de uso;
- nome, endereço/região, estágio, ficha técnica e diferenciais;
- fotos, renders, vídeos, plantas e indicação clara do que é ilustrativo;
- condições, preços ou chamadas comerciais autorizadas e com validade;
- mapa, pontos de interesse e tempos/distâncias conferidos;
- textos e avisos jurídicos/comerciais aplicáveis;
- endpoint externo do formulário, WhatsApp, agenda, analytics e pixels aprovados;
- política de privacidade, domínio e acessos para publicação.

## Escopo

Incluído:

- uma landing por empreendimento, páginas técnicas mínimas e obrigado opcional;
- galeria, plantas, mapa/link, formulário externo, WhatsApp e tracking opcional;
- configuração white-label, SEO, preview, Vercel e handoff.

Fora do escopo:

- catálogo de imóveis, filtros, favoritos, login, painel, CRM e integração com portais;
- disponibilidade, unidades, preços ou financiamento em tempo real;
- tour 3D produzido do zero, assinatura, proposta ou reserva de unidade;
- validação jurídica do conteúdo fornecido.

## Configuração white-label

Centralizar:

- modo, canonical, marca, tema, logos, favicon e contatos;
- proposta, ficha técnica, diferenciais, galeria, créditos e tipo de mídia;
- plantas, tipologias, áreas, localização e pontos de interesse;
- condições autorizadas, validade, avisos e responsáveis;
- formulário externo, WhatsApp, agenda, analytics, pixels e consentimento.

Preço, condição, metragem e disponibilidade devem aceitar ausência. Ao faltar confirmação, ocultar o dado ou exibir texto aprovado; nunca inferir. Cada mídia deve indicar alt, crédito e se é foto, render ou ilustração.

## SEO, privacidade, acessibilidade e desempenho

- Metadata única para o empreendimento, canonical, Open Graph, sitemap e robots.
- Dados estruturados apenas se representarem exatamente o conteúdo real; não criar estoque ou avaliações fictícias.
- Formulário solicita apenas dados necessários e aponta finalidade/privacidade antes do envio.
- Galeria, tabs e modal operam por teclado, gerenciam foco e possuem controles nomeados.
- Plantas têm descrição textual; informações não dependem somente da imagem ou da cor.
- Contraste AA, foco visível, skip link, headings e alvos de toque adequados.
- Hero com poster e mídia responsiva; imagens fora da dobra lazy-loaded e dimensões reservadas.
- Referência de qualidade: LCP até 2,5 s, INP até 200 ms e CLS até 0,1.
- Tracking opcional captura origem e eventos, nunca campos pessoais; segredos não ficam no browser.

## Etapas executáveis

### ETAPA-001 — Definir empreendimento demo, conteúdo e conformidade

Estado: [>] Liberada

Objetivo:
- Modelar uma instância demonstrativa e todos os campos autorizáveis do template.

Situação atual:
- Existe somente o arquétipo do catálogo.

Situação esperada:
- Inventário de seções, mídias, avisos, leads e configuração completo.

Áreas envolvidas:
- Empreendimento, ficha, galeria, plantas, localização, condições, formulário e SEO.

Comportamentos e critérios de aceite:
- Conteúdo demo é marcado como fictício/conceitual e usa noindex.
- Mídias têm origem, crédito, tipo e autorização registrados.
- Campos comerciais ausentes possuem regra de ocultação.

Dependências:
- Nenhuma.

Restrições:
- Não inventar unidades, preços, licenças, parceiros ou condições.

Fora do escopo:
- Implementar ou publicar.

Validação mínima:
- Conferir inventário contra as 15 seções e regras de ausência.

### ETAPA-002 — Construir base estática e sistema white-label

Estado: [ ] Planejada

Objetivo:
- Criar shell Astro, tokens, configuração, rotas e modos demo/produção.

Situação atual:
- Conteúdo está definido apenas documentalmente.

Situação esperada:
- Página base gera build estático e recebe toda a instância pela configuração.

Áreas envolvidas:
- Layout, páginas, configuração, estilos, assets e componentes base.

Comportamentos e critérios de aceite:
- Trocar empreendimento não exige alterar componentes.
- Campos opcionais não deixam vazios ou afirmações incompletas.
- npm run build gera dist; demo permanece não indexável.

Dependências:
- ETAPA-001.

Restrições:
- Sem adapter de servidor ou Supabase.

Fora do escopo:
- Galeria e formulário completos.

Validação mínima:
- Verificar tipos, build e preview com variações de conteúdo opcional.

### ETAPA-003 — Implementar narrativa, galeria, plantas e localização

Estado: [ ] Planejada

Objetivo:
- Construir a jornada visual e informativa nas 15 seções.

Situação atual:
- Há shell e configuração sem experiência completa.

Situação esperada:
- Usuário percorre hero, dados, mídias, plantas e mapa em qualquer tela.

Áreas envolvidas:
- Hero, ficha, diferenciais, galeria, vídeo, tabs, plantas, mapa, responsável, FAQ e CTAs.

Comportamentos e critérios de aceite:
- Foto/render/ilustração são distinguíveis.
- Galeria e tipologias funcionam por toque, teclado e leitor de tela.
- Vídeo não bloqueia conteúdo nem inicia com áudio.

Dependências:
- ETAPA-002.

Restrições:
- Não carregar todas as mídias pesadas na primeira dobra.

Fora do escopo:
- Tour 3D e busca por unidades.

Validação mínima:
- Testar 360 px, tablet e desktop, teclado, redução de movimento e conexão lenta.

### ETAPA-004 — Integrar captação, SEO e tracking

Estado: [ ] Planejada

Objetivo:
- Conectar formulário externo, WhatsApp, agenda, metadata e mensuração opcional.

Situação atual:
- Jornada existe sem entrega de lead validada.

Situação esperada:
- Lead segue ao destino aprovado e usuário recebe feedback/fallback.

Áreas envolvidas:
- Formulário, página de obrigado, URLs, UTMs, analytics/pixel, sitemap, robots e privacidade.

Comportamentos e critérios de aceite:
- Formulário acima ou abaixo da dobra conforme campanha, com consentimento aplicável.
- WhatsApp e agenda recebem contexto sem dados sensíveis na URL.
- Eventos não contêm campos pessoais; nenhum segredo fica exposto.

Dependências:
- ETAPA-003.

Restrições:
- Não afirmar integração com CRM sem contrato real.

Fora do escopo:
- Nutrição ou distribuição automática de leads.

Validação mínima:
- Envio autorizado de teste, links, metadata, eventos e fallback.

### ETAPA-005 — Personalizar e obter aprovação humana

Estado: [ ] Planejada

Objetivo:
- Substituir demo por materiais reais e validar conteúdo comercial/jurídico.

Situação atual:
- Template completo em modo demonstração.

Situação esperada:
- Preview do empreendimento aprovado antes da produção.

Áreas envolvidas:
- Marca, mídias, ficha, plantas, condições, avisos, leads, SEO e domínio.

Comportamentos e critérios de aceite:
- Responsável confirma cada metragem, condição, validade, mídia, crédito e aviso.
- Formulário e destinatários são testados; privacidade é aprovada.
- Nenhum texto/mídia demo permanece.

Dependências:
- ETAPA-004 e materiais autorizados.

Restrições:
- Preview não autoriza publicação ou DNS.

Fora do escopo:
- Aprovação regulatória feita pelo implementador.

Validação mínima:
- Aceite humano documentado e nova rodada após correções críticas.

### ETAPA-006 — Publicar na Vercel e entregar

Estado: [ ] Planejada

Objetivo:
- Publicar a landing aprovada e concluir handoff comercial/técnico.

Situação atual:
- Preview aprovado sem produção.

Situação esperada:
- Domínio ativo, leads chegando ao destino certo e manutenção documentada.

Áreas envolvidas:
- Repositório, Vercel, domínio, DNS, tracking e documentação.

Comportamentos e critérios de aceite:
- Build dist, HTTPS, canonical, robots, sitemap, formulário, WhatsApp e agenda funcionam.
- Handoff registra propriedade das contas, validade das condições e fluxo de atualização.
- Uma instância futura é copiada, não transformada em catálogo multiempreendimento.

Dependências:
- ETAPA-005 e autorização explícita.

Restrições:
- Deploy/DNS somente com acessos autorizados.

Fora do escopo:
- Gestão contínua de campanha ou disponibilidade.

Validação mínima:
- Smoke test de produção móvel/desktop e lead de teste identificado.

## Checklist de personalização e handoff

- [ ] Confirmar marcas, responsáveis, contatos e domínio.
- [ ] Validar ficha, metragens, plantas, imagens, créditos e caráter ilustrativo.
- [ ] Validar condições, validade e todos os avisos fornecidos.
- [ ] Configurar formulário, WhatsApp, agenda e tracking opcional.
- [ ] Revisar SEO, privacidade, acessibilidade, responsividade e performance.
- [ ] Gerar preview, obter aprovação humana e retirar noindex apenas da versão real.
- [ ] Publicar na Vercel e entregar fluxo de atualização/expiração de campanha.

## Referências oficiais

- [Astro — documentação](https://docs.astro.build/)
- [Astro — deploy estático](https://docs.astro.build/en/guides/deploy/)
- [Vercel — Astro](https://vercel.com/docs/frameworks/frontend/astro)
- [Web Vitals](https://web.dev/articles/vitals/)
- [WCAG 2.2 Quick Reference](https://www.w3.org/WAI/WCAG22/quickref/)

