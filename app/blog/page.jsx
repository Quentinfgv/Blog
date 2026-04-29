import Link from "next/link";

const URL = "http://jsonplaceholder.typicode.com/posts";

async function fetchArticles() {
  try {
    const response = await fetch(URL, {
      cache: 'no-store' // Pour toujours avoir les données fraîches
    });

    if (!response.ok) {
      throw new Error('Erreur lors de la récupération des articles');
    }

    const articles = await response.json();
    return articles;
  } catch (error) {
    console.error('Erreur:', error);
    return [];
  }
}

export default async function Blog() {
  const articles = await fetchArticles();
  return (
    <div className="container px-4 py-5">
      <h1 className="text-center">Welcome bro 😎</h1>
      <p className="text-center">les articles ({articles.length})</p>
      <div className="row">
        {articles.slice(0, 10).map((article) => (
          <div key={article.id} className="col-12 col-md-6 col-lg-4 mb-4">
            <div className="card h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title text-center">{article.title}</h5>
                <p className="card-text mt-3 flex-grow-1">{article.body.substring(0, 100)}...</p>
                <div className="text-center mt-3">
                  <Link href={`/blog/${article.id}`} className="btn btn-primary">
                    Lire plus
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}