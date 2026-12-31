import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  getDocs,
  collection,
  orderBy,
  query,
  where,
  limit,
} from 'firebase/firestore';

import { db } from '../../services/firebaseConnection';

interface UsuarioProps {
  id: string;
  nome: string;
  username: string;
}

interface LinkProps {
  id: string;
  name: string;
  url: string;
  background: string;
  color: string;
}

export function Perfil() {
  const [usuario, setUsuario] = useState<UsuarioProps>();
  const [links, setLinks] = useState<LinkProps[]>();

  const { username } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadUsuario() {
      const userRef = collection(db, 'users');
      const whereRef = where('username', '==', username);
      const queryRef = query(userRef, whereRef, limit(1));

      const snapshot = await getDocs(queryRef);
      if (snapshot.empty) {
        navigate('*');
        return;
      }

      const usuario = {
        id: snapshot.docs[0].id,
        nome: snapshot.docs[0].data().nome,
        username: snapshot.docs[0].data().username,
      } as UsuarioProps;

      setUsuario(usuario);
    }

    loadUsuario();
  }, [navigate, username]);

  useEffect(() => {
    function loadLinks() {
      if (!usuario) return;

      const linkRef = collection(db, 'links');
      const queryRef = query(
        linkRef,
        orderBy('created_at', 'asc'),
        where('uid', '==', usuario.id),
      );

      getDocs(queryRef).then((snapshot) => {
        const lista = [] as LinkProps[];

        snapshot.forEach((doc) => {
          lista.push({
            id: doc.id,
            name: doc.data().name,
            url: doc.data().url,
            color: doc.data().color,
            background: doc.data().background,
          });
        });

        setLinks(lista);
      });
    }

    loadLinks();
  }, [usuario]);

  return (
    <div className="flex flex-col w-full py-4 items-center justify-center">
      <h1 className="md:text-4xl text-3xl font-bold text-white mt-20">
        {usuario?.nome}
      </h1>

      <span className="text-gray-50 mb-5 mt-3">Veja meus links</span>

      <main className="flex flex-col w-11/12 max-w-xl text-center">
        {links?.map((link) => (
          <section
            key={link.id}
            className="mb-4 w-full py-2 rounded-lg select-none transition-transform hover:scale-101 cursor-pointer"
            style={{ backgroundColor: link.background, color: link.color }}
          >
            <a href={link.url} target="_blank">
              <p className="text-base md:text-lg">{link.name}</p>
            </a>
          </section>
        ))}
      </main>
    </div>
  );
}
