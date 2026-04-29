import Link from "next/link";

export default function UserCard({ user }) {
  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-center mb-3">{user.name}</h5>

        <div className="mt-auto text-center">
          <Link
            href={`/membres/${user.id}`}
            className="btn btn-primary"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}

