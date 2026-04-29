import { USERS_URL } from "@/utils/constant/url";

async function getUserById(id) {
  const res = await fetch(`${USERS_URL}/${id}`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error("User not found");
  }

  return res.json();
}

export default async function UserById({ params }) {
  const { id } = await params;

  let user = null;
  try {
    user = await getUserById(id);
  } catch (e) {
    console.error(e);
  }

  return (
    <div className="container py-5">
      {user ? (
        <>
          <h1 className="text-center mb-4">Fiche contact</h1>
          <h2 className="h4 text-center mb-3">{user.name}</h2>
          <p className="mt-3 text-center">
            <strong>Email :</strong> {user.email}
            <br />
            <strong>Téléphone :</strong> {user.phone}
            <br />
            <strong>Adresse :</strong> {user.address.street},{" "}
            {user.address.city}
            <br />
            <strong>Entreprise :</strong> {user.company.name}
          </p>
        </>
      ) : (
        <h1 className="text-center">Utilisateur introuvable</h1>
      )}
    </div>
  );
}

