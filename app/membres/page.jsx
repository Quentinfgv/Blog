import { USERS_URL } from "@/utils/constant/url";

async function fetchUsers() {
  const res = await fetch(USERS_URL, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error("Erreur lors de la récupération des utilisateurs");
  }

  return res.json();
}

export default async function Membres() {
  const users = await fetchUsers();

  return (
    <div className="container px-4 py-5">
      <h1 className="text-center mb-3">Liste des utilisateurs</h1>
      <p className="text-center mb-4">Utilisateurs ({users.length})</p>

      <div className="row">
        {users.map((user) => (
          <div key={user.id} className="col-12 col-md-6 col-lg-4 mb-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title text-center">{user.name}</h5>
                <p className="card-text mt-3">
                  <strong>Email :</strong> {user.email}
                  <br />
                  <strong>Ville :</strong> {user.address.city}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

