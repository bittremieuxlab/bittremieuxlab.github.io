type NewsItem = {
  id: string;
  title: string;
  date: string;
  description: string;
  url?: string;
};

type Props = {
  news: NewsItem[];
  baseUrl: string;
};

export default function NewsGrid({ news, baseUrl }: Props) {
  if (news.length === 0) {
    return (
      <p class="text-muted">
        There is no news to share at the moment. Check back soon for updates on our latest research,
        publications, and lab activities.
      </p>
    );
  }

  return (
    <div class="d-flex flex-column gap-3">
      {news.map((item) => {
        const href = item.url ?? `${baseUrl}/${item.id}`;
        return (
          <a
            key={item.id}
            href={href}
            class="card text-decoration-none text-reset border-0 shadow-sm site-card"
          >
            <div class="card-body">
              <p class="text-muted small mb-1">{item.date}</p>
              <div class="d-flex justify-content-between align-items-baseline gap-3">
                <h2 class="h5 card-title mb-1">{item.title}</h2>
                <span
                  class="bi bi-arrow-right text-body-secondary flex-shrink-0"
                  aria-hidden="true"
                />
              </div>
              <p class="card-text text-muted mb-0">{item.description}</p>
            </div>
          </a>
        );
      })}
    </div>
  );
}
