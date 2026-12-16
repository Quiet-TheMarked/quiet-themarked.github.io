export const locales = ['en-US', 'pt-BR'] as const;
export type Locale = typeof locales[number];
export const ui = {
'en-US': {
 subtitle: "Vini's Portfolio", positioning: 'Independent software · cybersecurity · applied intelligence',
 index:'Index', systems:'Systems', elements:'Elements', sandbox:'Sandbox', research:'Research', notes:'Notes', initiatives:'Initiatives', profile:'Profile', search:'Search',
 recent:'Recent activity', featured:'Featured system', related:'Related content', topics:'Explore by topic', directory:'Content directory',
 intro:'Explore, use, read, and build.', description:'Software, methods and working instruments, connected by the knowledge that makes them possible.',
 welcome:'An independent corner of the internet by Vinicius Coelho. Follow an idea from its constituent elements to the systems built with it, or try a tool for yourself.',
 directoryIntro:'Browse the published collection.', systemIntro:'Software and integrated projects: what they do, where they stand, and how to explore them.',
 elementIntro:'Methods and building blocks you can inspect and reuse.', sandboxIntro:'Small, practical instruments that run in your browser.',
 profileIntro:'Independent software development, cybersecurity, applied intelligence, automation and information discovery.',
 profileBody:'I build software for discovering, organizing and working with information. My interests connect software engineering, information retrieval, local AI and security investigation. This site brings together selected projects and practical methods, with clear distinctions between available software and work in development.',
 technical:'Technical focus', tools:'Development tools', contact:'Professional contact', siteInfo:'Site information', feed:'RSS feed',
 view:'Explore system', open:'Open instrument', published:'Published on this site', entries:'entries', entrySingular:'entry', mediaFlow:'PDF → VIDEO / AUDIO', unavailable:'Translation unavailable', originalPt:'Read the Portuguese original', translationFromPt:'AI-assisted translation from Portuguese. Project names and technical identifiers are preserved.', empty:'No public entries are available in this section.',
 searchIntro:'Search published titles, descriptions, topics and full text in English.', searchLabel:'Search the collection', query:'Try automation, text, or pdf2video', all:'All types', type:'Content type', results:'results', noResults:'No matching entries. Try another term or content type.',
 links:'Public links', status:'Availability', translation:'AI-assisted translation from English. Project names and technical identifiers are preserved.',
 original:'Read the English original', missing:'This entry is not available in English. Read the original in Portuguese.',
 skip:'Skip to content', language:'Language', diagram:'From elements to systems: explore the connected parts of this site.',
 figure:'Fig. 01 · Branching structures, connected knowledge', diagramSmall:'Methods → instruments → systems',
 aboutText:'Morphogenesis is the independent professional website of Vinicius Coelho (Quiet-TheMarked). English is the default; Portuguese translations share the same content relationships. The site stores only a language preference locally. Text processed in the Sandbox stays in your browser; no analytics or external AI services are used here.',
 noPage:'Page not found', noPageText:'This address does not point to a published page. Use the directory or search to continue.', back:'Return to Index',
 textLabel:'Text to inspect', textHint:'Paste text or one item per line. Processing happens only on this device. Input is not stored.',
 analyze:'Analyze text', dedupe:'Remove duplicate lines', clear:'Clear', characters:'characters', words:'words', lines:'non-empty lines', unique:'unique lines',
 output:'Output', emptyInput:'Enter some text to begin.', tooLong:'Use at most 100,000 characters.', countHint:'Words use language-aware segmentation. Line deduplication ignores outer whitespace, keeps case, and preserves the first occurrence.',
 copy:'Copy output', copied:'Copied.', copyError:'Copy is unavailable. Select and copy the output manually.', inputPlaceholder:'Paste your text here…',
 researchIntro:'Approved investigations and substantiated findings.', notesIntro:'Owner-authored publications.', initiativesIntro:'Selected independent endeavors.',
 },
'pt-BR': {
 subtitle:'Portfólio do Vini', positioning:'Desenvolvimento independente de software · cibersegurança · inteligência aplicada',
 index:'Índice', systems:'Sistemas', elements:'Elementos', sandbox:'Sandbox', research:'Pesquisa', notes:'Notas', initiatives:'Iniciativas', profile:'Perfil', search:'Buscar',
 recent:'Atividade recente', featured:'Sistema em destaque', related:'Conteúdo relacionado', topics:'Explorar por assunto', directory:'Diretório de conteúdo',
 intro:'Explore, use, leia e construa.', description:'Software, métodos e instrumentos funcionais, conectados pelo conhecimento que os torna possíveis.',
 welcome:'Um espaço independente na internet por Vinicius Coelho. Acompanhe uma ideia desde seus elementos constituintes até os sistemas construídos com ela, ou experimente uma ferramenta.',
 directoryIntro:'Navegue pela coleção publicada.', systemIntro:'Software e projetos integrados: o que fazem, em que estágio estão e como explorá-los.',
 elementIntro:'Métodos e componentes que você pode examinar e reutilizar.', sandboxIntro:'Instrumentos pequenos e práticos que funcionam no seu navegador.',
 profileIntro:'Desenvolvimento independente de software, cibersegurança, inteligência aplicada, automação e descoberta de informação.',
 profileBody:'Desenvolvo software para descobrir, organizar e trabalhar com informação. Meus interesses conectam engenharia de software, recuperação de informação, IA local e investigação de segurança. Este site reúne projetos selecionados e métodos práticos, distinguindo claramente o software disponível do trabalho em desenvolvimento.',
 technical:'Foco técnico', tools:'Ferramentas de desenvolvimento', contact:'Contato profissional', siteInfo:'Sobre o site', feed:'Feed RSS',
 view:'Explorar sistema', open:'Abrir instrumento', published:'Publicado neste site', entries:'entradas', entrySingular:'entrada', mediaFlow:'PDF → VÍDEO / ÁUDIO', unavailable:'Tradução indisponível', originalPt:'Ler o original em português', translationFromPt:'Tradução do português com auxílio de IA. Nomes de projetos e identificadores técnicos foram preservados.', empty:'Não há entradas públicas disponíveis nesta seção.',
 searchIntro:'Busque títulos, descrições, assuntos e textos completos publicados em português.', searchLabel:'Buscar na coleção', query:'Experimente automação, texto ou pdf2video', all:'Todos os tipos', type:'Tipo de conteúdo', results:'resultados', noResults:'Nenhuma entrada encontrada. Tente outro termo ou tipo de conteúdo.',
 links:'Links públicos', status:'Disponibilidade', translation:'Tradução do inglês com auxílio de IA. Nomes de projetos e identificadores técnicos foram preservados.',
 original:'Ler o original em inglês', missing:'Esta entrada não está disponível em português. Leia o original em inglês.',
 skip:'Pular para o conteúdo', language:'Idioma', diagram:'Dos elementos aos sistemas: explore as partes conectadas deste site.',
 figure:'Fig. 01 · Estruturas ramificadas, conhecimento conectado', diagramSmall:'Métodos → instrumentos → sistemas',
 aboutText:'Morphogenesis é o site profissional independente de Vinicius Coelho (Quiet-TheMarked). O inglês é o idioma padrão; as traduções em português compartilham as mesmas relações entre conteúdos. O site armazena localmente apenas a preferência de idioma. O texto processado no Sandbox permanece no navegador; não há análise de audiência nem serviços externos de IA neste site.',
 noPage:'Página não encontrada', noPageText:'Este endereço não corresponde a uma página publicada. Use o diretório ou a busca para continuar.', back:'Voltar ao Índice',
 textLabel:'Texto para examinar', textHint:'Cole um texto ou um item por linha. O processamento ocorre apenas neste dispositivo. O conteúdo inserido não é armazenado.',
 analyze:'Analisar texto', dedupe:'Remover linhas duplicadas', clear:'Limpar', characters:'caracteres', words:'palavras', lines:'linhas não vazias', unique:'linhas únicas',
 output:'Resultado', emptyInput:'Insira algum texto para começar.', tooLong:'Use no máximo 100.000 caracteres.', countHint:'A contagem de palavras usa segmentação adequada ao idioma. A remoção de duplicatas ignora espaços nas extremidades, diferencia maiúsculas de minúsculas e preserva a primeira ocorrência.',
 copy:'Copiar resultado', copied:'Copiado.', copyError:'Não foi possível copiar. Selecione e copie o resultado manualmente.', inputPlaceholder:'Cole seu texto aqui…',
 researchIntro:'Investigações aprovadas e conclusões fundamentadas.', notesIntro:'Publicações de autoria do proprietário.', initiativesIntro:'Iniciativas independentes selecionadas.',
 }
} satisfies Record<Locale, Record<string,string>>;
export type Strings = typeof ui['en-US'];
export const pathFor = (locale:Locale, path='') => `${locale === 'pt-BR' ? '/pt-br' : ''}/${path.replace(/^\/+|\/+$/g,'')}${path ? '/' : ''}`;
export const fullTitle = (locale:Locale) => `Morphogenesis — ${ui[locale].subtitle}`;
export const formatDate = (date:Date, locale:Locale) => new Intl.DateTimeFormat(locale,{ dateStyle:'medium',timeZone:'UTC' }).format(date);
export const formatNumber = (n:number, locale:Locale) => new Intl.NumberFormat(locale).format(n);
export const topicLabels:Record<string,Record<Locale,string>> = {
 automation:{'en-US':'Automation','pt-BR':'Automação'}, information:{'en-US':'Information retrieval','pt-BR':'Recuperação de informação'},
 text:{'en-US':'Text processing','pt-BR':'Processamento de texto'}, evidence:{'en-US':'Evidence','pt-BR':'Evidência'}, learning:{'en-US':'Learning','pt-BR':'Aprendizagem'}
};
