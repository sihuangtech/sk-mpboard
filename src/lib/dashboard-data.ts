import { prisma } from "@/lib/prisma";

export type DashboardAccount = {
  id: string;
  name: string;
  handle: string | null;
  industry: string | null;
  avatarUrl: string | null;
};

export type DashboardArticle = {
  id: string;
  title: string;
  category: string | null;
  publishDate: string;
  readNum: number;
  likeNum: number;
  commentCount: number;
  shareCount: number;
  favoriteCount: number;
  completionRate: number;
  avgReadMinutes: number;
  baselineReadNum: number;
};

export type DashboardStats = {
  reads: number;
  likes: number;
  comments: number;
  shares: number;
  favorites: number;
  baseline: number;
  articleCount: number;
  avgReads: number;
  shareRate: number;
  interactionRate: number;
  growth: number;
  completionRate: number;
};

export type DashboardData = {
  accounts: DashboardAccount[];
  account: DashboardAccount | null;
  articles: DashboardArticle[];
  stats: DashboardStats;
  latestAnalysisHtml: string | null;
  connectionError: string | null;
};

const emptyStats: DashboardStats = {
  reads: 0,
  likes: 0,
  comments: 0,
  shares: 0,
  favorites: 0,
  baseline: 0,
  articleCount: 0,
  avgReads: 0,
  shareRate: 0,
  interactionRate: 0,
  growth: 0,
  completionRate: 0,
};

export async function getDashboardData(accountId?: string): Promise<DashboardData> {
  try {
    // 看板入口统一从数据库读取公众号列表，不再提供任何 mock 回退。
    const accounts = await prisma.wechatAccount.findMany({
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        name: true,
        handle: true,
        industry: true,
        avatarUrl: true,
      },
    });

    // 没有指定公众号时，默认取当前用户可见列表里的第一个公众号。
    const account =
      accounts.find((item) => item.id === accountId) ?? accounts[0] ?? null;

    if (!account) {
      return {
        accounts,
        account: null,
        articles: [],
        stats: emptyStats,
        latestAnalysisHtml: null,
        connectionError: null,
      };
    }

    // 文章只取最新一条指标快照，避免看板统计重复计算历史快照。
    const [articles, latestBaseline, latestAnalysis] = await Promise.all([
      prisma.article.findMany({
        where: { accountId: account.id },
        orderBy: [{ publishDate: "desc" }, { createdAt: "desc" }],
        include: {
          metricSnapshots: {
            orderBy: { collectedAt: "desc" },
            take: 1,
          },
        },
      }),
      prisma.dailyBaseline.findFirst({
        where: { accountId: account.id },
        orderBy: { baselineDate: "desc" },
      }),
      prisma.aiAnalysis.findFirst({
        where: { accountId: account.id },
        orderBy: { generatedAt: "desc" },
      }),
    ]);

    const baselineSnapshot = normalizeBaselineSnapshot(latestBaseline?.snapshot);
    const rows = articles.map((article) => {
      const metric = article.metricSnapshots[0];
      const baselineReadNum =
        baselineSnapshot[article.id] ?? baselineSnapshot[article.title] ?? 0;

      return {
        id: article.id,
        title: article.title,
        category: article.category,
        publishDate: article.publishDate
          ? article.publishDate.toISOString().slice(0, 10)
          : "--",
        readNum: metric?.readNum ?? 0,
        likeNum: metric?.likeNum ?? 0,
        commentCount: metric?.commentCount ?? 0,
        shareCount: metric?.shareCount ?? 0,
        favoriteCount: metric?.favoriteCount ?? 0,
        completionRate: Number(metric?.completionRate ?? 0),
        avgReadMinutes: Number(metric?.avgReadMinutes ?? 0),
        baselineReadNum,
      };
    });

    const stats = getStats(rows, latestBaseline?.totalReads ?? 0);

    return {
      accounts,
      account,
      articles: rows,
      stats,
      latestAnalysisHtml: latestAnalysis?.contentHtml ?? null,
      connectionError: null,
    };
  } catch (error) {
    return {
      accounts: [],
      account: null,
      articles: [],
      stats: emptyStats,
      latestAnalysisHtml: null,
      connectionError:
        error instanceof Error ? error.message : "数据库连接失败，请检查 DATABASE_URL。",
    };
  }
}

function getStats(articles: DashboardArticle[], baselineTotal: number): DashboardStats {
  // 页面统计全部基于真实快照聚合，增长值来自“当前总阅读 - 每日基准”。
  const totals = articles.reduce(
    (acc, article) => {
      acc.reads += article.readNum;
      acc.likes += article.likeNum;
      acc.comments += article.commentCount;
      acc.shares += article.shareCount;
      acc.favorites += article.favoriteCount;
      acc.completionRate += article.completionRate;
      return acc;
    },
    { reads: 0, likes: 0, comments: 0, shares: 0, favorites: 0, completionRate: 0 },
  );

  const count = articles.length;
  const baseline = baselineTotal || articles.reduce((sum, article) => sum + article.baselineReadNum, 0);

  return {
    ...totals,
    baseline,
    articleCount: count,
    avgReads: count ? Math.round(totals.reads / count) : 0,
    shareRate: totals.reads ? (totals.shares / totals.reads) * 100 : 0,
    interactionRate: totals.reads
      ? ((totals.likes + totals.comments + totals.shares + totals.favorites) / totals.reads) * 100
      : 0,
    growth: totals.reads - baseline,
    completionRate: count ? totals.completionRate / count : 0,
  };
}

function normalizeBaselineSnapshot(snapshot: unknown) {
  // 兼容两种基准格式：直接的 { articleId: reads } 或带 articles 包裹的对象。
  if (!snapshot || typeof snapshot !== "object") {
    return {} as Record<string, number>;
  }

  const source = "articles" in snapshot ? (snapshot as { articles: unknown }).articles : snapshot;
  if (!source || typeof source !== "object") {
    return {} as Record<string, number>;
  }

  return Object.fromEntries(
    Object.entries(source).flatMap(([key, value]) =>
      typeof value === "number" ? [[key, value]] : [],
    ),
  );
}
