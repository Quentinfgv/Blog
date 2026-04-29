import Link from 'next/link'
import Container from './components/container'

export default function Home() {
  return (
    <>
      <Container />
      <div className="container px-4 pt-5">
        <h1 className="text-center">Welcome to my blog</h1>
        <p className="mt2 text-center">lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
        {/* Cards section */}
        <div className="row mt-5">
          {/* Card 1 */}
          <div className="col-12 col-sm-6 mb-4">
            <div className="card w-100 h-100">
              <img
                src="https://cocoricoweb.com/wp-content/uploads/2020/03/comment-creer-un-blog-intro-03-18-1246.jpg"
                className="card-img-top"
                alt="Blog"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title text-center">Card title</h5>
                <h6 className="card-subtitle mt-4 mb-2 text-muted">Votre carte blog</h6>
                <p className="card-text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                <div className="text-center">
                  <Link href="/blog" className="btn btn-info text-dark mt-2">visiter notre blog</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-12 col-sm-6 mb-4">
            <div className="card w-100 h-100">
              <img
                src="https://img.freepik.com/vecteurs-libre/piece-identite-personnelle_24877-81921.jpg?semt=ais_hybrid&w=740&q=80"
                className="card-img-top"
                alt="Membres"
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title text-center">Liste de membres</h5>
                <h6 className="card-subtitle mb-2 text-muted mt-4">Membres</h6>
                <p className="card-text">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
                <div className="text-center">
                  <Link href="/membres" className="btn btn-info text-dark mt-2">liste des membres</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
