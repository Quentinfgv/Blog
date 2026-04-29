import { URL } from "@/utils/constant/url";
import LikeButton from "@/app/components/LikeButton";

async function getArticleById(id) {
  const res = await fetch(`${URL}/${id}`, {
    // On peut aussi mettre une revalidation si besoin
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error("Article not found");
  }

  return res.json();
}

export default async function ArticleById({ params }) {
  // Sur les dernières versions de Next, `params` peut être un Promise
  const { id } = await params;

  let article = null;
  try {
    article = await getArticleById(id);
  } catch (e) {
    console.error(e);
  }

  return (
    <div className="container py-5">
      {article ? (
        <>
          <h1 className="text-center mb-4">Article n°{article.id}</h1>
          <h2 className="h4 text-center mb-3">{article.title}</h2>
          <p className="mt-3">{article.body}</p>
          <div className="text-center">
            <LikeButton />
          </div>
        </>
      ) : (
        <h1 className="text-center">Article introuvable</h1>
      )}
    </div>
  );
}

