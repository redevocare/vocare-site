import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

// ─── Edições ──────────────────────────────────────────────────────────────
const edicoes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/edicoes' }),
  schema: z.object({
    ano: z.number(),
    titulo: z.string(),
    status: z.enum(['aberta', 'em_andamento', 'concluida']),
    resumo: z.string(),
    numeros: z.array(z.object({ valor: z.string(), rotulo: z.string() })).default([]),
    livroUrl: z.string().optional(),
    livroTitulo: z.string().optional(),
    inscricoesAte: z.coerce.date().optional(),
    // Texto da próxima turma (aparece no aviso do topo).
    proximaTurma: z.string().optional(),
    // Link do formulário de inscrição (quando as inscrições abrirem).
    formularioUrl: z.string().optional(),
    // ID ou URL de um vídeo do YouTube da edição.
    videoYoutube: z.string().optional(),
    destaque: z.boolean().default(false),
  }),
});

// ─── Participantes, mentoras e professoras (a vitrine) ──────────────────────
const participantes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/participantes' }),
  schema: z.object({
    nome: z.string(),
    cidade: z.string(),
    uf: z.string(),
    edicao: z.string(),
    papel: z.enum(['participante', 'mentora', 'professora']),
    formacao: z.string().optional(),
    atuacao: z.string().optional(),
    frase: z.string().optional(),
    conquista: z.string().optional(),
    foto: z.string().optional(),
    linkedin: z.string().optional(),
    destaque: z.boolean().default(false),
  }),
});

// ─── Conteúdos / blog ───────────────────────────────────────────────────────
const historias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/historias' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    data: z.coerce.date(),
    autor: z.string().optional(),
    autorFoto: z.string().optional(),
    // Imagem de capa do conteúdo.
    capa: z.string().optional(),
    categoria: z.enum(['Bastidores', 'Trajetórias', 'Ideias', 'Avisos']).default('Bastidores'),
    destaque: z.boolean().default(false),
  }),
});

// ─── Membros da Rede Vocare ────────────────────────────────────────────────
const membros = defineCollection({
  loader: file('./src/data/membros.json', {
    parser: (text) => JSON.parse(text).membros,
  }),
  schema: z.object({
    id: z.string(),
    nome: z.string(),
    setor: z.enum([
      'Setor público',
      'Organismos internacionais',
      'Terceiro setor',
      'Academia',
      'Setor privado',
    ]).optional(),
    area: z.string().optional(),
    edicao: z.string().optional(),
    uf: z.string().optional(),
    // País (para o mapa). Vazio = Brasil.
    pais: z.string().optional(),
    // Marque true para aparecer destacado como Diretoria Executiva no topo.
    diretoria: z.boolean().default(false),
    atuacao: z.string().optional(),
    bio: z.string().optional(),
    foto: z.string().optional(),
    linkedin: z.string().optional(),
  }),
});

// ─── Parceiros e apoiadores ─────────────────────────────────────────────────
const parceiros = defineCollection({
  loader: file('./src/data/parceiros.json', {
    parser: (text) => JSON.parse(text).parceiros,
  }),
  schema: z.object({
    id: z.string(),
    nome: z.string(),
    tipo: z.enum(['realizacao', 'apoio', 'parceiro']),
    url: z.string().optional(),
    logo: z.string().optional(),
  }),
});

// ─── Destaques da rede (notícias: livros, aprovações, conquistas) ────────────
const destaques = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/destaques' }),
  schema: z.object({
    titulo: z.string(),
    texto: z.string(),
    data: z.coerce.date(),
    imagem: z.string().optional(),
    // IDs de membros citados (ligam para o perfil da pessoa em /membros).
    membros: z.array(z.string()).default([]),
    // Link externo opcional (notícia, livro, etc.).
    link: z.string().optional(),
    destaque: z.boolean().default(false),
  }),
});

// ─── Linha do tempo / projetos anteriores da Vocare ─────────────────────────
const linhadotempo = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/linhadotempo' }),
  schema: z.object({
    titulo: z.string(),
    // Período em texto (ex.: "2017", "2019–2021", "Março de 2023").
    periodo: z.string(),
    // Data usada só para ordenar (ex.: 2017-01-01).
    data: z.coerce.date(),
    texto: z.string(),
    imagem: z.string().optional(),
    link: z.string().optional(),
    destaque: z.boolean().default(false),
  }),
});

export const collections = {
  edicoes,
  participantes,
  parceiros,
  historias,
  membros,
  destaques,
  linhadotempo,
};
