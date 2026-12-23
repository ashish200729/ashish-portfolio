import type { ResearchNote } from './research';

const assets = '/assets/research/stratum';

export const stratum: ResearchNote = {
  slug: 'stratum',
  projectSlug: 'stratum',
  kind: 'working-paper',
  theme: 'atlas',
  eyebrow: 'Information retrieval',
  title: 'Stratum and the cost of stopping early',
  summary: 'How much of a vector index should a CPU search before it trusts the results? I built Stratum in Rust to measure the trade-off.',
  result: '98.66% recall@10 on held-out filters, up from 77.62%, with p95 latency nearly halved.',
  stats: [
    { value: '98.66%', label: 'Recall@10 on held-out filters, up from 77.62%' },
    { value: '92.5 µs', label: 'p95 latency at that recall, down from 176.3 µs' },
    { value: '0.786 ms', label: 'p95 on one million vectors at 97.97% recall' },
  ],
  date: 'December 2026',
  createdAt: '2026-12-12',
  keywords: ['Stratum', 'vector search', 'filtered retrieval', 'approximate nearest neighbors', 'Rust', 'IVF', 'quantization'],
  cover: {
    src: `${assets}/valley.webp`,
    alt: 'An illustrated river cuts through layered green ridges that dissolve into points of ink.',
  },
  socialImage: { src: `${assets}/social.png`, alt: 'Stratum, a working paper on filtered vector search by Ashish Prajapati, illustrated with a layered river valley.' },
  pdfUrl: '/research/stratum/paper.pdf',
  abstract: [
    { text: 'A search can return ten valid results and still miss most of the ten nearest ones. In my first implementation, Stratum stopped searching after a fixed number of partitions as long as enough vectors passed the filter. Across 1,296 filtered queries it missed 2,403 of 11,160 eligible neighbors.' },
    { text: 'I replaced that stopping rule with a planner that estimates the quality and cost of searching further. On a new set of 20,000 vectors, pooled recall at ten rose from 77.62% to 98.66%. The 95th percentile of search latency fell from 176.33 to 92.50 microseconds. The trade-off changes with the data, and even a high average recall can hide a complete miss on an individual query.' },
  ],
  sections: [
    {
      id: 'stopping', title: 'Where the neighbors went',
      paragraphs: [
        { text: 'Imagine searching a library for the ten passages closest to a question, using only books published after 2020. A filter tells us which passages qualify. It says nothing about whether the nearest qualifying passage sits in a part of the index we skipped.' },
        { text: 'I started this experiment after reading how Exa (exa.ai) uses clustering, compression and CPU instructions for web search. I implemented Stratum independently on one laptop. Exa’s production system was outside the study.', citations: ['exa'] },
        { text: 'I used an inverted file index (IVF). K-means groups vectors around centers. A query ranks those centers by distance, then probes the lists of vectors assigned to nearby centers. To isolate routing loss, I kept full-precision scoring and changed only the probe budget.', citations: ['ivf'] },
      ],
      figure: {
        kind: 'table', interaction: 'probes',
        title: '01 / How far should the search go?',
        description: 'The same 1,296 queries, 20,000 vectors and 128 lists. Each setting changes how many lists IVF-Flat can visit.',
        columns: ['Probes', 'Found', 'Recall@10', 'p95 (µs)'],
        rows: [
          ['8', '6,220', '55.73%', '103.13'], ['16', '7,405', '66.35%', '122.92'],
          ['32', '9,026', '80.88%', '167.71'], ['64', '10,273', '92.05%', '256.54'],
          ['96', '10,751', '96.34%', '339.83'], ['128', '11,160', '100%', '419.00'],
        ],
        note: 'Fixed IVF falls back to an exhaustive scan when it finds too few candidates. The original automatic planner also chose exact search for selective filters, which explains its higher 78.47% recall.',
      },
    },
    {
      id: 'planner', title: 'A stopping rule for filters',
      paragraphs: [
        { text: 'On the original workload, the planner chose exact search 648 times and full-precision IVF 648 times. I confirmed the distinction by rescoring 40 scalar candidates at 16 probes. That recovered exactly as many neighbors as full-precision IVF at 16 probes. No amount of rescoring could recover a row in an unvisited list.' },
        { text: 'The new planner starts with the eligible rows. It combines metadata bitmaps and counts matches in each list. At build time I use up to 24 base vectors as calibration queries, excluding each query’s own row. I record where its true neighbors rank in the ordered lists and how often they survive a compressed shortlist.' },
        { text: 'At query time the planner weights that history by the eligible fraction in each list. It compares the estimated work of an exact scan with the cost of probing, scoring and reranking. When the estimated recall is too low, the search expands into new lists while keeping the best candidates in one heap.' },
        { text: 'I found a failure when a filter excluded the cluster nearest the query. Scaling a tiny amount of remaining evidence to 100% made the model overconfident. Stratum now scans eligible rows exactly when local evidence is too thin. ACORN studies the related problem of filtered retrieval on graphs. My experiment uses inverted lists.', citations: ['acorn'] },
      ],
    },
    {
      id: 'filters', title: 'Testing unseen queries',
      paragraphs: [
        { text: 'I froze the planner before the final 3,240 paired cases. I tested on an Apple M4 with 16 GiB of RAM, using release builds and one query at a time. Each size had three query streams, 12 queries per stream, five predicate families and six requested selectivities from 0.01% to 100%. The filters included skew, positive and negative correlation, and compound expressions. I gave some vectors identical coordinates to test how the engine handles ties.' },
        { text: 'For each query I sorted all qualifying vectors by distance, breaking ties by ID. Pooled recall divides the total number of correct IDs by the total number available, capped at K per query. Empty sets count toward latency and contribute no hits or denominator. A separate Python implementation checked the predicates and exact ordering. Across the final holdout, 144 cases had no eligible rows. The other 3,096 cases determined pooled recall.' },
      ],
      figure: {
        kind: 'table', interaction: 'workloads',
        title: '02 / The cost of higher recall',
        description: 'Balanced execution compared with the original planner and exhaustive search on held-out synthetic data.',
        columns: ['Rows / D / K', 'Original', 'Balanced', 'p95 (µs)', 'Exact p95 (µs)'],
        rows: [
          ['5K / 16 / 1', '97.97%', '99.47%', '16.54', '41.71'],
          ['20K / 32 / 10', '77.62%', '98.66%', '92.50', '220.04'],
          ['40K / 64 / 25', '50.05%', '98.52%', '287.25', '847.96'],
        ],
        note: 'D is the vector dimension. K is the requested result count. All three variables change together. The p95 column measures balanced search.',
      },
    },
    {
      id: 'compact', title: 'One million vectors',
      paragraphs: [
        { text: 'I also measured unfiltered search in a separate, read-only index. One million 128-dimensional FP32 vectors occupy 512 MB before indexing. I learned a minimum and step size per coordinate, stored one byte per value and arranged the codes in list order. On Apple Silicon, a NEON kernel scores those bytes against the original query.' },
        { text: 'I rebuilt the compact index on an Apple M4 with 16 GiB of RAM. I used 2,048 lists, 64 probes, Euclidean distance, ten results and one query thread. I fixed the settings before testing on SIFT rows 3,003 through 3,302. There was no FP32 reranking. On 300 fresh SIFT1M queries, one process recovered 2,939 of 3,000 neighbors at 0.786 ms p95, with 148.91 MB peak resident memory.', citations: ['ann'] },
        { text: 'I also changed how I wrote the index. The first writer held the whole compressed array in memory alongside the FP32 store. Streaming the codes to disk produced identical bytes and lowered peak memory from 718.14 to 587.94 MB. The paired build and export took 36.60 seconds, up from 35.72. I measured one build per writer. The file was 138.12 MB.' },
      ],
    },
    {
      id: 'comparison', title: 'Where other indexes win',
      paragraphs: [
        { text: 'For each engine I started three serving processes on the same 300 queries. Each received three warm-ups. The graph indexes answered faster, and FAISS stored its scalar index in a slightly smaller file. The Rust timer measured direct calls. The competing libraries ran through Python bindings, so their process memory includes the interpreter.', citations: ['faiss', 'hnsw'] },
        { text: 'I included the graph settings closest to Stratum’s recall and kept all the IVF methods at 64 probes. Across the three Stratum runs, p95 varied from 0.783 to 0.796 ms. Repeating the same queries estimates timing variation. It gives us no new evidence about recall on a different query population.' },
      ],
      figure: {
        kind: 'table', interaction: 'engines',
        title: '03 / Speed and memory at similar recall',
        description: 'SIFT1M, K = 10. Median p95 across three runs and the largest observed serving RSS in decimal MB.',
        columns: ['Index', 'Recall@10', 'p95 (ms)', 'Peak MB'],
        rows: [
          ['Stratum SQ8', '97.97%', '0.786', '148.91'],
          ['FAISS IVF-Flat', '98.93%', '0.501', '580.78'],
          ['FAISS IVF-SQ8', '97.70%', '2.560', '193.40'],
          ['FAISS HNSW', '98.20%', '0.229', '698.50'],
          ['hnswlib', '98.43%', '0.317', '829.46'],
        ],
        note: 'IVF uses 64 probes and the graph indexes use efSearch 128. FAISS CPU 1.12.0 and hnswlib 0.8.0. The records include the other settings and mapped IVF runs.',
      },
    },
    {
      id: 'limits', title: 'What the numbers leave out',
      paragraphs: [
        { text: 'The compact measurement excludes index construction, metadata filters, network calls and embedding generation. SIFT describes images with integer-valued coordinates. On a 10,000-row subset of 512-dimensional DBpedia text embeddings, balanced cosine search reached 98% recall at 1.933 ms p95. That experiment used 60 queries. It measures neighbor agreement, not how useful a passage is to a reader.', citations: ['dbpedia'] },
        { text: 'One-bit codes exposed the danger of assuming that all vectors have the same distribution. A sign bit on a nonnegative SIFT coordinate only distinguishes zero from a positive value. On GloVe, changing the threshold to the sample mean actually reduced recall from 18.33% to 17.17%. Rescoring 1,024 candidates brought it back to 82.17%.' },
        { text: 'On a repeat of the original workload, moving from 78.47% to 98.86% recall reduced throughput from 34,353 to 31,331 queries per second. Across the broader holdout, balanced search fell below 95% recall on 190 of 3,096 nonempty cases. Even high-recall mode missed individual K = 1 neighbors. When missing one result is unacceptable, I use exact search.' },
      ],
    },
  ],
  references: [
    { id: 'exa', label: 'Exa (exa.ai). How we built a web-scale vector database.', url: 'https://exa.ai/blog/building-web-scale-vector-db' },
    { id: 'ivf', label: 'FAISS. Inverted files and scalar quantization.', url: 'https://github.com/facebookresearch/faiss/wiki/Faiss-indexes' },
    { id: 'acorn', label: 'Patel, Kraft, Guestrin and Zaharia. ACORN (2024).', url: 'https://arxiv.org/abs/2403.04871' },
    { id: 'ann', label: 'ANN-Benchmarks. Datasets and evaluation.', url: 'https://ann-benchmarks.com/' },
    { id: 'faiss', label: 'FAISS. Similarity search and clustering.', url: 'https://github.com/facebookresearch/faiss' },
    { id: 'hnsw', label: 'hnswlib. Approximate nearest neighbors.', url: 'https://github.com/nmslib/hnswlib' },
    { id: 'dbpedia', label: 'Qdrant. DBpedia entities, text-embedding-3-small.', url: 'https://huggingface.co/datasets/Qdrant/dbpedia-entities-openai3-text-embedding-3-small-512-100K' },
  ],
  records: [
    { label: 'Probe experiment, per query', url: `${assets}/probe-trials.csv` },
    { label: 'Original planner baseline', url: `${assets}/baseline.csv` },
    { label: 'Original workload rerun', url: `${assets}/legacy-mix.csv` },
    { label: 'Held-out filters by workload', url: `${assets}/holdout-filters.csv` },
    { label: 'SIFT1M queries and exact neighbor IDs', url: `${assets}/sift-queries.csv` },
    { label: 'Native search measurements', url: `${assets}/native-median.csv` },
    { label: 'Matched recall comparisons', url: `${assets}/matched.csv` },
    { label: 'Index construction and memory', url: `${assets}/construction.csv` },
    { label: 'Semantic embedding experiments', url: `${assets}/semantic.csv` },
  ],
};
